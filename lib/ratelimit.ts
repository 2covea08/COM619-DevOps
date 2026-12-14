import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"

const redis = Redis.fromEnv();

export const commentLimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(3, "1 m"),
    analytics: true,
    prefix: "ratelimit:comment"
});

export const profileLimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "30 s"),
    analytics: true,
    prefix: "ratelimit:profile"
})

export const likeLimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(10, "30 s"),
    analytics: true,
    prefix: "ratelimit:like"
})