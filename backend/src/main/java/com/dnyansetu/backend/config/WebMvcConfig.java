package com.dnyansetu.backend.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import java.io.File;
import java.nio.file.Paths;

@Configuration
public class WebMvcConfig implements WebMvcConfigurer {

    @Value("${app.upload.dir}")
    private String uploadDir;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String absolutePath = Paths.get(uploadDir).toAbsolutePath().toString();
        
        // Ensure directory exists
        File uploadFolder = new File(absolutePath);
        if (!uploadFolder.exists()) {
            uploadFolder.mkdirs();
        }

        registry.addResourceHandler("/uploads/**")
                .addResourceLocations(Paths.get(absolutePath).toUri().toString());
    }
}
