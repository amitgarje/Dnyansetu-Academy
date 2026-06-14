package com.dnyansetu.backend.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.util.Date;
import java.time.LocalTime;

@Entity
@Table(name = "live_classes")
public class LiveClass {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "live_class_id")
    private Integer liveClassId;

    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "batch_id", nullable = false)
    @JsonIgnoreProperties({"course", "students"})
    private Batch batch;

    @Column(name = "class_date", nullable = false)
    @Temporal(TemporalType.DATE)
    private Date classDate;

    @Column(name = "class_time", nullable = false)
    private LocalTime classTime;

    @Column(name = "duration")
    private String duration; // e.g. "60 mins"

    @Column(name = "live_url")
    private String liveUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private LiveClassStatus status = LiveClassStatus.SCHEDULED;

    @Column(name = "created_at", updatable = false)
    @Temporal(TemporalType.TIMESTAMP)
    private Date createdAt = new Date();

    // Getters and Setters
    public Integer getLiveClassId() { return liveClassId; }
    public void setLiveClassId(Integer liveClassId) { this.liveClassId = liveClassId; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Batch getBatch() { return batch; }
    public void setBatch(Batch batch) { this.batch = batch; }
    public Date getClassDate() { return classDate; }
    public void setClassDate(Date classDate) { this.classDate = classDate; }
    public LocalTime getClassTime() { return classTime; }
    public void setClassTime(LocalTime classTime) { this.classTime = classTime; }
    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }
    public String getLiveUrl() { return liveUrl; }
    public void setLiveUrl(String liveUrl) { this.liveUrl = liveUrl; }
    public LiveClassStatus getStatus() { return status; }
    public void setStatus(LiveClassStatus status) { this.status = status; }
    public Date getCreatedAt() { return createdAt; }
    public void setCreatedAt(Date createdAt) { this.createdAt = createdAt; }
}
