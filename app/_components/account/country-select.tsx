"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";
import { countriesByRegion, flagImageUrl } from "@/app/_lib/helpers";

const REGIONS = countriesByRegion();

function CountrySelect({ name, id, defaultCode }: CountrySelectProps) {
  const [code, setCode] = useState(defaultCode ?? "");

  return (
    <Select name={name} value={code} onValueChange={setCode}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue placeholder="Choose your country" />
      </SelectTrigger>
      <SelectContent className="max-h-80">
        {REGIONS.map(({ region, countries }, index) => (
          <Fragment key={region}>
            {index > 0 && <SelectSeparator />}
            <SelectGroup>
              <SelectLabel>{region}</SelectLabel>
              {countries.map((country) => (
                <SelectItem key={country.code} value={country.code}>
                  <span className="flex items-center gap-3">
                    <Image
                      src={flagImageUrl(country.code)}
                      alt=""
                      width={20}
                      height={14}
                      className="h-3.5 w-5 object-cover"
                    />
                    {country.name}
                  </span>
                </SelectItem>
              ))}
            </SelectGroup>
          </Fragment>
        ))}
      </SelectContent>
    </Select>
  );
}

export default CountrySelect;
