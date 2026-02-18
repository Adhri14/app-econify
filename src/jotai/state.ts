// jotai/state.ts
import { atom } from "jotai";

export type MetaType = {
    data?: MetaDataType;
    status: boolean;
    isLoading?: boolean;
};

export type MetaDataType = {
    title: string;
    description: string;
    image: string;
    url: string;
};

export const metaDataAtom = atom<MetaType>({
    data: {
        title: '',
        description: '',
        image: '',
        url: '',
    },
    status: false,
    isLoading: false,
});
