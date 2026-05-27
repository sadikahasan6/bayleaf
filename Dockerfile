# Build stage - using the alpine Zig 0.16.0 image
FROM kassany/alpine-ziglang:0.16.0 AS build
WORKDIR /app
COPY . .
# This will compile using your build.zig
RUN zig build

# Run stage
FROM alpine:3.19
WORKDIR /app
# Copy the built executable (adjust path based on your build.zig)
COPY --from=build /app/zig-out/bin/* /app/
ENV PORT=10000
EXPOSE ${PORT}
CMD ["./app"]