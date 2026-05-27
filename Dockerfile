# Build stage - using official Zig image
FROM ziglang/zig:0.16.0 AS build
WORKDIR /app
COPY . .
RUN zig build-exe src/main.zig -fstrip

# Run stage
FROM debian:bookworm-slim
WORKDIR /app
COPY --from=build /app/main .
# Set the port Render expects
ENV PORT=10000
EXPOSE ${PORT}
CMD ["./main"]