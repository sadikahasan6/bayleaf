FROM kassany/alpine-ziglang:0.16.0 AS build
WORKDIR /app
COPY . .
RUN zig build

FROM alpine:3.19
WORKDIR /app
# Copy the BayLeaf executable from the build stage
COPY --from=build /app/zig-out/bin/BayLeaf /app/BayLeaf
ENV PORT=10000
EXPOSE ${PORT}
CMD ["./BayLeaf"]