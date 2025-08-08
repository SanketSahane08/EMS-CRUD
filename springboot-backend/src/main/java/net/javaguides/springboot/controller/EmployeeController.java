package net.javaguides.springboot.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import net.javaguides.springboot.exception.ResourceNotFoundException;
import net.javaguides.springboot.model.Employee;
import net.javaguides.springboot.repository.EmployeeRepository;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/v1/")
public class EmployeeController {

	@Autowired
	private EmployeeRepository employeeRepository;
	
	// get all employees
	@GetMapping("/employees")
	public List<Employee> getAllEmployees(){
		return employeeRepository.findAll();
	}
	
 //create employee rest api ;
	@PostMapping("/employees")
	public Employee createEmployee(@RequestBody Employee employee) {
		return employeeRepository.save(employee);
	}
	
	// get employee by id rest api
	@GetMapping("/employees/{id}")
	public ResponseEntity<Employee> getEmployeeById(@PathVariable Long id) {
		Employee employee = employeeRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Employee not exist with id :" + id));
		return ResponseEntity.ok(employee);
	}
	
	// update employee rest api
	
	@PutMapping("/employees/{id}")
	public ResponseEntity<Employee> updateEmployee(@PathVariable Long id, @RequestBody Employee employeeDetails){
		Employee employee = employeeRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Employee not exist with id :" + id));
		
		employee.setFirstName(employeeDetails.getFirstName());
		employee.setLastName(employeeDetails.getLastName());
		employee.setEmailId(employeeDetails.getEmailId());
		
		Employee updatedEmployee = employeeRepository.save(employee);
		return ResponseEntity.ok(updatedEmployee);
	}
	
	// delete employee rest api
	@DeleteMapping("/employees/{id}")
	public ResponseEntity<Map<String, Boolean>> deleteEmployee(@PathVariable Long id){
		Employee employee = employeeRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Employee not exist with id :" + id));
		
		employeeRepository.delete(employee);
		Map<String, Boolean> response = new HashMap<>();
		response.put("deleted", Boolean.TRUE);
		return ResponseEntity.ok(response);
	}
	
	
 }








// package net.javaguides.springboot.controller;

// import net.javaguides.springboot.model.Employee;
// import net.javaguides.springboot.repository.EmployeeRepository;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.multipart.MultipartFile;

// import java.io.File;
// import java.io.IOException;
// import java.time.LocalDate;

// @RestController
// @RequestMapping("/api/v1/employees")
// @CrossOrigin(origins = "http://localhost:3000") // Adjust as needed
// public class EmployeeController {

//     @Autowired
//     private EmployeeRepository employeeRepository;

//     @PostMapping(consumes = {"multipart/form-data"})
//     public String addEmployee(
//             @RequestParam("firstName") String firstName,
//             @RequestParam("lastName") String lastName,
//             @RequestParam("email") String email,
//             @RequestParam("phone") String phone,
//             @RequestParam("dob") String dob,
//             @RequestParam("gender") String gender,
//             @RequestParam("address") String address,
//             @RequestParam("doj") String doj,
//             @RequestParam("photo") MultipartFile photo
//     ) throws IOException {

//         // Save photo to folder (you can change path)
//         String uploadDir = "uploads/";
//         File uploadFolder = new File(uploadDir);
//         if (!uploadFolder.exists()) uploadFolder.mkdirs();

//         String fileName = System.currentTimeMillis() + "_" + photo.getOriginalFilename();
//         File dest = new File(uploadDir + fileName);
//         photo.transferTo(dest);

//         Employee employee = new Employee(
//                 firstName,
//                 lastName,
//                 email,
//                 phone,
//                 LocalDate.parse(dob),
//                 gender,
//                 address,
//                 LocalDate.parse(doj),
//                 fileName
//         );

//         employeeRepository.save(employee);
//         return "Employee saved successfully";
//     }
// }





