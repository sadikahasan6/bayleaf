FROM kassany/alpine-ziglang:0.16.0 AS build
WORKDIR /app
COPY . .
RUN zig build
RUN echo "=== Build output ===" && ls -la /app/zig-out/bin/ || echo "No zig-out/bin"
RUN echo "=== Root directory ===" && ls -la /app/

FROM alpine:3.19
WORKDIR /app
# Try common locations
COPY --from=build /app/zig-out/bin/* /app/ 2>/dev/null || true
COPY --from=build /app/* /app/ 2>/dev/null || true
RUN echo "=== Files in /app ===" && ls -la /app/
ENV PORT=10000
EXPOSE ${PORT}
CMD ["./main"] 