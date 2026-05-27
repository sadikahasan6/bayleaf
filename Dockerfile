# Build stage - using the alpine Zig 0.16.0 image
FROM kassany/alpine-ziglang:0.16.0 AS build
WORKDIR /app
COPY . .
RUN zig build-exe src/main.zig -fstrip

# Run stage
FROM alpine:3.19
WORKDIR /app
COPY --from=build /app/main .
ENV PORT=10000
EXPOSE ${PORT}
CMD ["./main"]