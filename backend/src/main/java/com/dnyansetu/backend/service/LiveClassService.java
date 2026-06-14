package com.dnyansetu.backend.service;

import com.dnyansetu.backend.entity.Batch;
import com.dnyansetu.backend.entity.LiveClass;
import com.dnyansetu.backend.entity.LiveClassStatus;
import com.dnyansetu.backend.exception.ResourceNotFoundException;
import com.dnyansetu.backend.repository.BatchRepository;
import com.dnyansetu.backend.repository.LiveClassRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LiveClassService {

    @Autowired
    private LiveClassRepository liveClassRepository;

    @Autowired
    private BatchRepository batchRepository;

    public List<LiveClass> getAllLiveClasses() {
        return liveClassRepository.findAll();
    }

    public List<LiveClass> getLiveClassesByBatch(Integer batchId) {
        return liveClassRepository.findByBatch_BatchId(batchId);
    }

    public List<LiveClass> getOngoingLiveClassesByBatch(Integer batchId) {
        return liveClassRepository.findByBatch_BatchIdAndStatus(batchId, LiveClassStatus.ONGOING);
    }

    public LiveClass createLiveClass(LiveClass liveClassDetails, Integer batchId) {
        Batch batch = batchRepository.findById(batchId)
                .orElseThrow(() -> new ResourceNotFoundException("Batch not found"));
        liveClassDetails.setBatch(batch);
        if (liveClassDetails.getStatus() == null) {
            liveClassDetails.setStatus(LiveClassStatus.SCHEDULED);
        }
        return liveClassRepository.save(liveClassDetails);
    }

    public LiveClass updateLiveClass(Integer id, LiveClass liveClassDetails, Integer batchId) {
        LiveClass liveClass = liveClassRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("LiveClass not found"));
        
        Batch batch = batchRepository.findById(batchId)
                .orElseThrow(() -> new ResourceNotFoundException("Batch not found"));
        
        liveClass.setTitle(liveClassDetails.getTitle());
        liveClass.setDescription(liveClassDetails.getDescription());
        liveClass.setBatch(batch);
        liveClass.setClassDate(liveClassDetails.getClassDate());
        liveClass.setClassTime(liveClassDetails.getClassTime());
        liveClass.setDuration(liveClassDetails.getDuration());
        liveClass.setLiveUrl(liveClassDetails.getLiveUrl());
        if (liveClassDetails.getStatus() != null) {
            liveClass.setStatus(liveClassDetails.getStatus());
        }

        return liveClassRepository.save(liveClass);
    }

    public LiveClass updateLiveClassStatus(Integer id, LiveClassStatus status) {
        LiveClass liveClass = liveClassRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("LiveClass not found"));
        liveClass.setStatus(status);
        return liveClassRepository.save(liveClass);
    }

    public void deleteLiveClass(Integer id) {
        LiveClass liveClass = liveClassRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("LiveClass not found"));
        liveClassRepository.delete(liveClass);
    }
}
