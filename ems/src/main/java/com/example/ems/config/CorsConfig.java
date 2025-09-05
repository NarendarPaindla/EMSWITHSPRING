package com.example.ems.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.*;

@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        // Allow Vite dev server
        registry.addMapping("/**")
                .allowedOrigins("https://xfi5v1-3000.bytexl.dev/")
                .allowedMethods("*")
                .allowedHeaders("*");
    }
}
