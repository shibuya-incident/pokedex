export interface PokemonDetail {
    readonly id: number;
    readonly name: string;
    readonly height: number;
    readonly weight: number;

    readonly sprites: {
        readonly front_default: string | null;
        readonly other?: {
            readonly ['official-artwork']?: {
                readonly front_default: string | null;
            };
        };
    };

    readonly types: readonly {
        readonly slot: number;
        readonly type: {
            readonly name: string;
            readonly url: string;
        };
    }[];

    readonly abilities: readonly {
        readonly is_hidden: boolean;
        readonly slot: number;
        readonly ability: {
            readonly name: string;
            readonly url: string;
        };
    }[];

    readonly stats: readonly {
        readonly base_stat: number;
        readonly effort: number;
        readonly stat: {
            readonly name: string;
            readonly url: string;
        };
    }[];
}
