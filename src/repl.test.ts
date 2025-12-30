import { ShallowLocations } from "./PokeAPI.js";
import { Cache, CacheEntry } from "./pokecache.js";
import { test, expect } from "vitest";

test.concurrent.each([
  {
    key: "https://pokeapi.co/api/v2/location-area",
    val: {
      count: 10,
      next: "https://pokeapi.co/api/v2/location-area",
      previous: null,
      results: [
        {
          name:"testData",
          url: "https://pokeapi.co/api/v2/location-area"
        }
      ]
    },
    interval: 500, // 1/2 second
  },
  {
    key: "https://pokeapi.co/api/v2/location-area",
    val: {
      count: 10,
      next: "https://pokeapi.co/api/v2/location-area",
      previous: "https://pokeapi.co/api/v2/location-area",
      results: [
        {
          name:"testData",
          url: "https://pokeapi.co/api/v2/location-area"
        }
      ]
    },
    interval: 1000, // 1 second
  },
])("Test Caching $interval ms", async ({ key, val, interval }) => {
  const cache = new Cache(interval);


  cache.add(key, val);
  const cached = cache.get(key);
  expect(cached).toEqual(val);

  await new Promise((resolve) => setTimeout(resolve, interval + 100));
  const reaped = cache.get<ShallowLocations>(key);
  expect(reaped).toBe(undefined);

  cache.stopReapLoop();
});