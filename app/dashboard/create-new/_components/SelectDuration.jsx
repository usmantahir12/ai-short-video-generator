import React, { useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"; // Ensure this path is correct

function SelectDuration({ onUserSelect }) {
  const [selectedOption, setSelectedOption] = useState("");

  return (
    <div className="mt-7">
      <h2 className="font-bold text-2xl text-cyan-800 mb-2">Duration</h2>
      <p className="text-gray-600 mb-4">Select the Duration of Your Video</p>

      {/* Select Component */}
      <Select
        onValueChange={(value) => {
          setSelectedOption(value);
          if (value !== "Custom prompt") {
            onUserSelect("duration", value);
          }
        }}
      >
        <SelectTrigger className="w-full border mt-2 p-6 text-lg border-gray-300 rounded-md">
          <SelectValue placeholder="Select Duration" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="60 Seconds">60 Seconds</SelectItem>
          <SelectItem value="120 Seconds">120 Seconds</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

export default SelectDuration;
