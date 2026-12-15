package com.gptuniverse.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/models")
@CrossOrigin(origins = "http://localhost:5173")
public class ModelController {

    @GetMapping
    public List<Map<String, Object>> getAllModels() {
        return List.of(
            Map.of("id", "gpt-1", "name", "GPT-1", "year", 2018, "parameters", "117M"),
            Map.of("id", "gpt-2", "name", "GPT-2", "year", 2019, "parameters", "1.5B"),
            Map.of("id", "gpt-3", "name", "GPT-3", "year", 2020, "parameters", "175B"),
            Map.of("id", "gpt-3-5", "name", "GPT-3.5 (ChatGPT)", "year", 2022, "parameters", "175B + RLHF"),
            Map.of("id", "gpt-4", "name", "GPT-4", "year", 2023, "parameters", "~1.76T MoE"),
            Map.of("id", "gpt-4o", "name", "GPT-4o", "year", 2024, "parameters", "Omni"),
            Map.of("id", "gpt-5", "name", "GPT-5", "year", 2025, "parameters", "Unified Reasoning")
        );
    }
}
