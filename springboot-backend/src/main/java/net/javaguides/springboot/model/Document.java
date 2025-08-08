// package net.javaguides.springboot.model;

// import jakarta.persistence.*;
// import lombok.*;

// @Entity
// @Table(name = "documents")
// @Getter
// @Setter
// @NoArgsConstructor
// @AllArgsConstructor
// public class Document {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     @Lob
//     @Column(name = "aadhar")
//     private byte[] aadhar;

//     @Lob
//     @Column(name = "pan")
//     private byte[] pan;

//     @Lob
//     @Column(name = "passport")
//     private byte[] passport;

//     @Lob
//     @Column(name = "bank")
//     private byte[] bank;

//     @Lob
//     @Column(name = "degree")
//     private byte[] degree;
// }

package net.javaguides.springboot.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "documents")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Document {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String aadhar;
    private String pan;
    private String passport;
    private String bank;
    private String degree;
}
