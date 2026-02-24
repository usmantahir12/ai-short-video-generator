"use client";

import React, { useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"; // Adjust the path if necessary
import { Item } from "@radix-ui/react-select";
import { Textarea } from "@/components/ui/textarea";

const SelectTopic = ({ onUserSelect }) => {
  const options = [
    "custom prompt",
    "Random AI story",
    "Scary Story",
    "Historical Facts",
    "Bed Time Stories",
    "Motivational",
    "Fun Facts",
  ];

  const [selectedOption, setSelectOption] = useState("");

  // Debugging: Check the selectedOption value when it changes
  const handleValueChange = (value) => {
    console.log("Selected value:", value); // Log the selected value to verify
    setSelectOption(value);
    // You can trigger the onUserSelect callback here if necessary
    if (value !== "custom prompt") {
      onUserSelect("topic", value);
    }
  };

  return (
    <div className="p-4">
      <h2 className="font-bold text-2xl text-cyan-800 mb-2">Content</h2>
      <p className="text-gray-600 mb-4">What is the topic of your video?</p>

      {/* Select Component */}
      <Select onValueChange={handleValueChange}>
        <SelectTrigger className="w-full border mt-2 p-6 text-lg border-gray-300 rounded-md">
          <SelectValue placeholder="Content Type " />
        </SelectTrigger>
        <SelectContent>
          {options.map((item, index) => (
            <SelectItem key={index} value={item}>
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Conditionally render Textarea based on the selected option */}
      {selectedOption === "custom prompt" && (
        <Textarea
          className="mt-3"
          onChange={(e) => onUserSelect("topic", e.target.value)}
          placeholder="Write Prompt on which you want to generate the video"
        />
      )}
    </div>
  );
};

export default SelectTopic;
