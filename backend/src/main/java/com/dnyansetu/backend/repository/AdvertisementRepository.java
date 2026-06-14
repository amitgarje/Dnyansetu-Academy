package com.dnyansetu.backend.repository;

import com.dnyansetu.backend.entity.Advertisement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AdvertisementRepository extends JpaRepository<Advertisement, Integer> {
    List<Advertisement> findAllByOrderByDisplayOrderAsc();
    List<Advertisement> findByActiveTrueOrderByDisplayOrderAsc();
}
