package com.grownkin.backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {
    @GetMapping("/v1/health")
    public HealthResponse health() {
        return new HealthResponse("ok", "grownkin-backend");
    }

    public record HealthResponse(String status, String service) {}
}
