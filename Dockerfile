# Build stage
FROM zigbuild/zig:0.11.0 AS build
WORKDIR /app
COPY . .
RUN zig build-exe src/main.zig

# Run stage
FROM debian:bookworm-slim
WORKDIR /app
COPY --from=build /app/main .
CMD ["./main"]