import { Brand, Data, Effect } from "effect"

type UserId = Brand.Branded<string, "UserId">
const UserId = Brand.nominal<UserId>()

interface User {
  readonly id: UserId
  readonly name: string
}

class InvalidUser extends Data.TaggedError("InvalidUser")<{
  readonly cause: unknown
}> {}

class HttpError extends Data.TaggedError("HttpError")<{
  readonly status: number
  readonly cause: unknown
}> {}

const fetchJson = Effect.fn("fetchJson")(function*(url: string) {
  const response = yield* Effect.tryPromise({
    try: (signal) => fetch(url, { signal }),
    catch: (cause) => new HttpError({ status: 503, cause })
  })

  if (!response.ok) {
    return yield* new HttpError({
      status: response.status,
      cause: response.statusText
    })
  }

  return yield* Effect.tryPromise({
    try: async () => {
      const json: unknown = await response.json()
      return json
    },
    catch: (cause) => new HttpError({ status: 503, cause })
  })
})

export const parseUser = Effect.fn("parseUser")(function*(
  input: unknown
): Effect.fn.Return<User, InvalidUser> {
  if (
    typeof input === "object" &&
    input !== null &&
    "id" in input &&
    "name" in input &&
    typeof input.id === "string" &&
    typeof input.name === "string"
  ) {
    return {
      id: UserId(input.id),
      name: input.name
    }
  }

  return yield* new InvalidUser({ cause: input })
})

export const getUser = Effect.fn("getUser")(function*(id: UserId) {
  const json = yield* fetchJson(`/api/users/${id}`)
  return yield* parseUser(json)
})

export const displayName = Effect.fn("displayName")((id: UserId) =>
  getUser(id).pipe(
    Effect.map((user) => user.name),
    Effect.catchTag("InvalidUser", () => Effect.succeed("Anonymous"))
  )
)

export const batched = Effect.forEach(
  [UserId("u_1"), UserId("u_2"), UserId("u_3")],
  (id) => displayName(id),
  { concurrency: 2 }
)

Effect.runPromise(displayName(UserId("u_1")))
