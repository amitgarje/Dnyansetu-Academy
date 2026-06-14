package com.dnyansetu.backend.service;

import com.dnyansetu.backend.entity.Advertisement;
import com.dnyansetu.backend.exception.ResourceNotFoundException;
import com.dnyansetu.backend.repository.AdvertisementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdvertisementService {

    @Autowired
    private AdvertisementRepository advertisementRepository;

    public List<Advertisement> getAllAdvertisements() {
        return advertisementRepository.findAllByOrderByDisplayOrderAsc();
    }

    public List<Advertisement> getActiveAdvertisements() {
        return advertisementRepository.findByActiveTrueOrderByDisplayOrderAsc();
    }

    public Advertisement createAdvertisement(Advertisement advertisement) {
        return advertisementRepository.save(advertisement);
    }

    public Advertisement updateAdvertisement(Integer id, Advertisement advertisementDetails) {
        Advertisement advertisement = advertisementRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Advertisement not found"));
        
        advertisement.setTitle(advertisementDetails.getTitle());
        if (advertisementDetails.getImageUrl() != null) {
            advertisement.setImageUrl(advertisementDetails.getImageUrl());
        }
        advertisement.setRedirectUrl(advertisementDetails.getRedirectUrl());
        advertisement.setDisplayOrder(advertisementDetails.getDisplayOrder());
        advertisement.setStartDate(advertisementDetails.getStartDate());
        advertisement.setEndDate(advertisementDetails.getEndDate());
        advertisement.setActive(advertisementDetails.getActive());

        return advertisementRepository.save(advertisement);
    }

    public void deleteAdvertisement(Integer id) {
        Advertisement advertisement = advertisementRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Advertisement not found"));
        advertisementRepository.delete(advertisement);
    }
}
