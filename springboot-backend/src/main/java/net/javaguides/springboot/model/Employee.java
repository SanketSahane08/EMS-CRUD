package net.javaguides.springboot.model;

import jakarta.persistence.*;

@Entity
@Table(name = "employees")
public class Employee {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long id;
	
	@Column(name = "first_name")
	private String firstName;

	@Column(name = "last_name")
	private String lastName;
	
	@Column(name = "email_id")
	private String emailId;
	
	public Employee() {
		
	}
	
	public Employee(String firstName, String lastName, String emailId) {
		super();
		this.firstName = firstName;
		this.lastName = lastName;
		this.emailId = emailId;
	}
	public long getId() {
		return id;
	}
	public void setId(long id) {
		this.id = id;
	}
	public String getFirstName() {
		return firstName;
	}
	public void setFirstName(String firstName) {
		this.firstName = firstName;
	}
	public String getLastName() {
		return lastName;
	}
	public void setLastName(String lastName) {
		this.lastName = lastName;
	}
	public String getEmailId() {
		return emailId;
	}
	public void setEmailId(String emailId) {
		this.emailId = emailId;
	}
}






// package net.javaguides.springboot.model;

// import jakarta.persistence.*;
// import java.time.LocalDate;

// @Entity
// @Table(name = "employees")
// public class Employee {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private long id;

//     @Column(name = "first_name")
//     private String firstName;

//     @Column(name = "last_name")
//     private String lastName;

//     @Column(name = "email_id")
//     private String email;

//     @Column(name = "phone")
//     private String phone;

//     @Column(name = "dob")
//     private LocalDate dob;

//     @Column(name = "gender")
//     private String gender;

//     @Column(name = "address")
//     private String address;

//     @Column(name = "doj")
//     private LocalDate doj;

//     @Column(name = "photo")
//     private String photo;

//     public Employee() {
//     }

//     public Employee(String firstName, String lastName, String email, String phone, LocalDate dob,
//                     String gender, String address, LocalDate doj, String photo) {
//         this.firstName = firstName;
//         this.lastName = lastName;
//         this.email = email;
//         this.phone = phone;
//         this.dob = dob;
//         this.gender = gender;
//         this.address = address;
//         this.doj = doj;
//         this.photo = photo;
//     }

//     // 👉 Add Getters and Setters for all fields here...
// }
