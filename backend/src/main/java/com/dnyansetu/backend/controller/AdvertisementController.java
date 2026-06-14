package com.dnyansetu.backend.controller;

import com.dnyansetu.backend.entity.Advertisement;
import com.dnyansetu.backend.service.AdvertisementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;
import java.text.SimpleDateFormat;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class AdvertisementController {

    @Autowired
    private AdvertisementService advertisementService;

    @Value("${app.upload.dir:./uploads}")
    private String uploadDir;

    @GetMapping("/public/advertisements")
    public ResponseEntity<List<Advertisement>> getActiveAdvertisements() {
        return ResponseEntity.ok(advertisementService.getActiveAdvertisements());
    }

    @GetMapping("/admin/advertisements")
    public ResponseEntity<List<Advertisement>> getAllAdvertisements() {
        return ResponseEntity.ok(advertisementService.getAllAdvertisements());
    }

    @PostMapping("/admin/advertisements")
    public ResponseEntity<Advertisement> createAdvertisement(
            @RequestParam("title") String title,
            @RequestParam(value = "redirectUrl", required = false) String redirectUrl,
            @RequestParam(value = "displayOrder", required = false, defaultValue = "0") Integer displayOrder,
            @RequestParam(value = "startDate", required = false) String startDate,
            @RequestParam(value = "endDate", required = false) String endDate,
            @RequestParam(value = "active", required = false, defaultValue = "true") Boolean active,
            @RequestParam(value = "file", required = false) MultipartFile file) throws Exception {

        Advertisement ad = new Advertisement();
        ad.setTitle(title);
        ad.setRedirectUrl(redirectUrl);
        ad.setDisplayOrder(displayOrder);
        ad.setActive(active);
        
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
        if (startDate != null && !startDate.isEmpty()) {
            ad.setStartDate(sdf.parse(startDate));
        }
        if (endDate != null && !endDate.isEmpty()) {
            ad.setEndDate(sdf.parse(endDate));
        }

        if (file != null && !file.isEmpty()) {
            ad.setImageUrl(saveFile(file, "advertisements"));
        } else {
            ad.setImageUrl("https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=400");
        }

        return ResponseEntity.ok(advertisementService.createAdvertisement(ad));
    }

    @PutMapping("/admin/advertisements/{id}")
    public ResponseEntity<Advertisement> updateAdvertisement(
            @PathVariable Integer id,
            @RequestParam("title") String title,
            @RequestParam(value = "redirectUrl", required = false) String redirectUrl,
            @RequestParam(value = "displayOrder", required = false, defaultValue = "0") Integer displayOrder,
            @RequestParam(value = "startDate", required = false) String startDate,
            @RequestParam(value = "endDate", required = false) String endDate,
            @RequestParam(value = "active", required = false, defaultValue = "true") Boolean active,
            @RequestParam(value = "file", required = false) MultipartFile file) throws Exception {

        Advertisement adDetails = new Advertisement();
        adDetails.setTitle(title);
        adDetails.setRedirectUrl(redirectUrl);
        adDetails.setDisplayOrder(displayOrder);
        adDetails.setActive(active);
        
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
        if (startDate != null && !startDate.isEmpty()) {
            adDetails.setStartDate(sdf.parse(startDate));
        }
        if (endDate != null && !endDate.isEmpty()) {
            adDetails.setEndDate(sdf.parse(endDate));
        }

        if (file != null && !file.isEmpty()) {
            adDetails.setImageUrl(saveFile(file, "advertisements"));
        }

        return ResponseEntity.ok(advertisementService.updateAdvertisement(id, adDetails));
    }

    @DeleteMapping("/admin/advertisements/{id}")
    public ResponseEntity<?> deleteAdvertisement(@PathVariable Integer id) {
        advertisementService.deleteAdvertisement(id);
        return ResponseEntity.ok().build();
    }

    private String saveFile(MultipartFile file, String subDir) throws IOException {
        Path uploadPath = Paths.get(uploadDir, subDir);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }
        String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
        Path filePath = uploadPath.resolve(fileName);
        Files.copy(file.getInputStream(), filePath);
        return "/uploads/" + subDir + "/" + fileName;
    }
}
