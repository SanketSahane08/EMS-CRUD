package net.javaguides.springboot.repository;

//package com.yourcompany.yourapp.repository;
import net.javaguides.springboot.model.Leave;
//import com.yourcompany.yourapp.model.Leave;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LeaveRepository extends JpaRepository<Leave, Long> {
}
