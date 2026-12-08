import { SimpleOrRangeSlider } from "./SimpleOrRangeSlider.js";
import type { SimpleOrRangeSliderProps } from "./SimpleOrRangeSlider.js";
import type { ReactComponent } from "../tools/ReactComponent.js";

export type RangeSliderProps = Omit<SimpleOrRangeSliderProps, "valueLow"> & {
    valueLow: number;
};

export const RangeSlider: ReactComponent<RangeSliderProps> =
    SimpleOrRangeSlider;
