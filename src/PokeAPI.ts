import { Cache, CacheEntry } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
    #cache =  new Cache(10000)
  constructor() {
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area`;

    const isInCache = this.#cache.get<ShallowLocations>(url)

    if (!isInCache) {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const result: ShallowLocations = await response.json();

      this.#cache.add(url, result)

      return result;
    }
    return isInCache
    
  }

    async fetchLocation(locationName: string): Promise<Location> {
      const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

      const isInCache = this.#cache.get<Location>(url)

      if(!isInCache)
      {
          const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result: Location = await response.json();

      return result;
      }

      return isInCache;
    
    }

    async fetchPokemon(pokemonName: string): Promise<PokemonInfo>
    {
      const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

          const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result: PokemonInfo = await response.json();

      return result;

    }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};


export interface Location {
  encounter_method_rates: EncounterMethodRate[]
  game_index: number
  id: number
  location: LocationDet
  name: string
  names: Name[]
  pokemon_encounters: PokemonEncounter[]
}

export interface EncounterMethodRate {
  encounter_method: EncounterMethod
  version_details: VersionDetail[]
}

export interface EncounterMethod {
  name: string
  url: string
}

export interface VersionDetail {
  rate: number
  version: Version
}

export interface Version {
  name: string
  url: string
}

export interface LocationDet {
  name: string
  url: string
}

export interface Name {
  language: Language
  name: string
}

export interface Language {
  name: string
  url: string
}

export interface PokemonEncounter {
  pokemon: Pokemon
  version_details: VersionDetail2[]
}

export interface Pokemon {
  name: string
  url: string
}

export interface VersionDetail2 {
  encounter_details: EncounterDetail[]
  max_chance: number
  version: Version2
}

export interface EncounterDetail {
  chance: number
  condition_values: any[]
  max_level: number
  method: Method
  min_level: number
}

export interface Method {
  name: string
  url: string
}

export interface Version2 {
  name: string
  url: string
}

export interface PokemonInfo {
  abilities: []
  base_experience: number
  cries: {}
  forms: []
  game_indices: []
  height: number
  held_items: []
  id: number
  is_default: boolean
  location_area_encounters: string
  moves: []
  name: string
  order: number
  past_abilities: []
  past_types: any[]
  species: {}
  sprites: {}
  stats: Stat[]
  types: Type[]
  weight: number
}

export interface Stat {
  base_stat: number
  effort: number
  stat: Stat2
}

export interface Stat2 {
  name: string
  url: string
}

export interface Type {
  slot: number
  type: {
    name: string,
    url: string
  }
}
