package net.javaguides.springboot.controller;

import net.javaguides.springboot.model.Document;
import net.javaguides.springboot.repository.DocumentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/documents")
@CrossOrigin(origins = "http://localhost:3000")
public class DocumentController {

    private final String uploadDir = System.getProperty("user.dir") + "/public/uploads";

    @Autowired
    private DocumentRepository documentRepository;

    @PostMapping("/upload")
    public Document uploadFiles(
            @RequestParam(value = "aadhar", required = false) MultipartFile aadhar,
            @RequestParam(value = "pan", required = false) MultipartFile pan,
            @RequestParam(value = "passport", required = false) MultipartFile passport,
            @RequestParam(value = "bank", required = false) MultipartFile bank,
            @RequestParam(value = "degree", required = false) MultipartFile degree) throws IOException {

        Document doc = new Document();

        // Create uploads directory if it doesn't exist
        File dir = new File(uploadDir);
        if (!dir.exists()) {
            dir.mkdirs();
        }

        doc.setAadhar(saveFile(aadhar));
        doc.setPan(saveFile(pan));
        doc.setPassport(saveFile(passport));
        doc.setBank(saveFile(bank));
        doc.setDegree(saveFile(degree));

        return documentRepository.save(doc);
    }

    private String saveFile(MultipartFile file) throws IOException {
        if (file == null || file.isEmpty())
            return null;

        String originalFilename = StringUtils.cleanPath(file.getOriginalFilename());
        String uniqueFilename = UUID.randomUUID() + "_" + originalFilename;
        Path filePath = Paths.get(uploadDir, uniqueFilename);
        Files.write(filePath, file.getBytes());

        return "/uploads/" + uniqueFilename; // Return relative path
    }

    @GetMapping("/all")
    public List<Document> getAllDocuments() {
        return documentRepository.findAll();
    }
}
