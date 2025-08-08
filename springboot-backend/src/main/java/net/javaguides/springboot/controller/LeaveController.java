package net.javaguides.springboot.controller;

//package com.yourcompany.yourapp.controller;

import net.javaguides.springboot.model.Leave;
import net.javaguides.springboot.repository.LeaveRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/v1/leaves")
public class LeaveController {

    @Autowired
    private LeaveRepository leaveRepository;

    @PostMapping
    public Leave submitLeave(@RequestBody Leave leave) {
        return leaveRepository.save(leave);
    }

    @GetMapping
    public List<Leave> getAllLeaves() {
        return leaveRepository.findAll();
    }
}
