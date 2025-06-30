import React from "react";
import { Slider } from "@/components/slider";
import useDebounce from "@/hooks/useDebounce";
import { useUpdateFilterQuery } from "@/lib/useUpdateFilterQuery";
import helpers from "@/helpers";

const Price = () => {
  const updateQuery = useUpdateFilterQuery();
  const [value, setValue] = React.useState<number[]>([0, 1000000]);
  const debouncedValue = useDebounce(value, 500); // 500ms debounce

  React.useEffect(() => {
    // This will run only after the user stops sliding for 500ms
    updateQuery("price", debouncedValue.join(",") || undefined);
    // Here you can update the query string or trigger API calls
  }, [debouncedValue]);

  return (
    <div>
      <Slider
        min={0}
        max={1000000}
        minStepsBetweenThumbs={100}
        step={100}
        formatLabel={(value) => `${helpers.convertToReadable(value)} UZS`}
        value={value}
        onValueChange={(values) => {
          setValue(values);
        }}
      />
    </div>
  );
};

export default Price;
