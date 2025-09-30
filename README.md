[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/co02Vmtr)

## Requirements for Group Project

[Read the instruction](https://github.com/STIWK2124-A242/class-activity-stiwk2124/blob/main/Group_Project_Guideline.md)

## Refer to the link below for the `Group Name` and `Group Members`

https://github.com/STIWK2124-A242/class-activity-stiwk2124/blob/main/NewGroupMembers.md

## Group Info:

1. Matric Number & Name & Photo & Phone Number
1. Mention who the leader is.
1. Mention your group name for Assignment-1 and Assignment-2
1. Other related info (if any)

| Group Member       | #1 (CHONG YONG XUAN) Leader | #2 (POH PING SENG) | #3 (SITI NURBATRISHA BT ABD HALIM) | #4 (NUR FATIHAH BINTI ISMAIL) | #5 (MUHAMMAD RIZKI FATRA) | #6 (MUHAMMAD FAQRIEZ FARHAN BIN ROHAIDZAM) | #7 (KAVILASHWINII SUBRAMANIAM) |
|--------------------|----------------------|---------------------|------------------------------------|-------------------------------|----------------------------|--------------------------------------------|-------------------------------|
| Matric Number      | 291692               | 293403              | 292828                             | 292013                        | 290911                     | 294988                                     | 296336                        |
| Phone Number       | 018-5787201          | 011-26449649        | 017-9134281                        | 019-9744370                   | 016-2508620                | 017-4429742                                 | 017-5182808                   |
| A1 & A2 Group Name | nezha & nezha2       | nezha & nezha2      | webexians & webexian              | webexians & webexian         | webexians & webexian      | repo-ranger                                 | error404                      |
| Picture            | <img src="https://github.com/user-attachments/assets/29408cd8-3dc7-41be-89c0-be5773c3a79c" width="100"/> | <img src="https://github.com/user-attachments/assets/131fbfd4-5867-43ca-8da3-7cb442b4d810" width="100"/> | <img src="https://github.com/user-attachments/assets/177e2d82-8a2f-4f2c-866a-93c0ac2baca5" width="100"/> | <img src="https://github.com/user-attachments/assets/333a5702-b700-4615-9274-9861f5ffbae5" width="100"/> | <img src="https://github.com/user-attachments/assets/c480afab-30bc-4ac2-b5d8-e7f48da752e8" width="100"/> | <img src="https://github.com/user-attachments/assets/6fba3b5b-606c-475a-bb40-035f2faf5f24" width="100"/> | <img src="https://github.com/user-attachments/assets/bcd4283d-40c1-449f-8e9e-509ad8df93dc" width="100"/> |


<br>
<br>

## Title of your application (a unique title)

Qurba E-commerce

## Abstract (in 300 words)

**Background**

 Produk AMEEN is a product line under Qurba Food Industries, specializing in Malaysian-made food items such as sauces, spice blends, and herbal honey. Initially, the business relied on a static WordPress website for product cataloging, which lacked transactional capabilities, backend control, and customer interaction. This limited the business's potential in the growing digital commerce sector.


**Problem Statement**

The absence of online purchasing, order management, and customer interaction features in the current platform hinders scalability. Small businesses like Produk AMEEN often struggle to access full-stack, scalable e-commerce solutions tailored to their needs, leading to missed sales opportunities, inefficient inventory handling, and unsatisfactory customer experiences.

**Main objective**

This group project builds upon our prior development efforts: the backend system completed in Assignment 1 and the frontend interface developed in Assignment 2. The main objective is to integrate both components into a fully functional e-commerce web application for Produk AMEEN using Angular for the frontend and Spring Boot for the backend. In addition, three new key features wishlist, user profile, and review and rating system are introduced to enhance user engagement and platform usability.

**Methodology**

The system follows a Single Page Application (SPA) architecture [1][7], with Angular Material applied for responsive and modern UI styling. The backend uses Spring Boot to expose RESTful APIs, connected to a MySQL database. Authentication and role-based access control are implemented using JWT (JSON Web Token) [3][4][5][6], providing secure login and user differentiation (admin vs. customer). Version control is managed using GitHub, and the deployment environment is containerized using Docker, coordinated via a Docker-compose.yml file. The project was developed using Agile methodology, with iterative sprints, regular sprint reviews, and backlog refinement to ensure continuous improvement and progress tracking.

**Result**

The completed application supports comprehensive e-commerce functionalities, including product browsing, shopping cart, secure checkout, order history viewing, and administrative panels for managing products and orders. The three additional features wishlist, user profile, and product review & rating—further enrich the user experience and increase customer interaction. Docker images were successfully published to Docker Hub, ensuring readiness for cloud deployment or server hosting.

**Conclusion**

This project demonstrates that combining Angular, Spring Boot, and Docker under Agile practices can result in a scalable, secure, and user-friendly e-commerce solution. By adopting modern web development standards [4][6][7] and Single-Page Application (SPA) principles [1], Produk AMEEN now has a robust digital platform capable of supporting growth, enhancing customer engagement, and operating efficiently in Malaysia’s competitive online marketplace.

## Link for Docker Image
Dockerhub link

```bash
https://hub.docker.com/r/chongyongxuan/ameen-market-backend/tags
```
```bash
https://hub.docker.com/r/chongyongxuan/ameen-market-frontend/tags
```

## Instructions on how to run Docker.
### Prerequisites
- Docker Desktop must be installed and running on your machine
- Ensure you have cloned the whole repository to your local machine
- Have installed any IDE such as IntelliJ or Visual Studio Code

### Instructions 
How to Run This Application Using Docker

Step 1: Clone the Repository
<br>
First, clone this repository from GitHub:
<br>
Press Win + R, type cmd, and press Enter

<br>
<img src="https://github.com/user-attachments/assets/70addc93-fcf8-49b3-834d-4ef0f5973f5c" width="400"/>
<br>

Choose the folder where you want to store the project, and type:

```
cd "the name of the folder"
```

And run:

```bash
git clone https://github.com/STIWK2124-A242/groupproject-codex.git
```

Then navigate into the project folder:

```
cd groupproject-codex
```

<br>
<br>
<img src="https://github.com/user-attachments/assets/5bb55cc4-f687-45b6-b5b2-2b62ef151ef9" width="400"/>
<br>
<br>
<br>
Step 2: Start the Containers
<br>
In the Command Prompt, run:

```bash
docker-compose up
```
<br>
This will automatically start the frontend and backend containers using the docker-compose.yml file.
<br>
<br>
<p align="center"> <img src="https://github.com/user-attachments/assets/cd95c860-c008-42b4-83a6-408826c7eed6" width="400"/> </p>
<br>
Step 3: Stop the Containers
<br>
To stop the containers, press:

```
Ctrl + C
```

Then, to properly shut everything down, run:

```bash
docker-compose down
```
<br>
<p align="center"> <img src="https://github.com/user-attachments/assets/ebb857b0-2ae3-4013-bb15-e27796ebe886" width="400"/> </p>
<br>

## List of all the endpoints

### Authentication: Customer & Admin
| Endpoint          | Description  |
|-------------------|----------------------|
|POST http://localhost:8080/qurba/api/auth/register|Registration Process for Customer & admin|
|POST http://localhost:8080/qurba/api/auth/login|Login Process for Customer & Admin|

### Role: CUSTOMER
| Endpoint          | Description          |
|-------------------|----------------------|
|GET http://localhost:8080/qurba/api/products|List All Products|
|GET http://localhost:8080/qurba/api/products/sort?sortOrder=asc|Price - Sort Ascending|
|GET http://localhost:8080/qurba/api/products/sort?sortOrder=desc|Price - Sort Descending|
|GET http://localhost:8080/qurba/api/products/search?query=minyak|Search by Name or Description|
|GET http://localhost:8080/qurba/api/products/filter?category=madu|Filter by Category|
|GET http://localhost:8080/qurba/api/products/search-filter-sort?category=minuman&query=teh&sortOrder=asc|Combine - Sort, Filter, Search|
|POST http://localhost:8080/qurba/api/cart/{userid}/add?productId=1&quantity=2|Add Product to Cart|
|GET http://localhost:8080/qurba/api/cart/{userid}|Get User Carts|
|PUT http://localhost:8080/qurba/api/cart/{userid}/update?productld=1&quantity=3|Update Cart Item Quantity|
|DELETE http://localhost:8080/qurba/api/cart/{userid}/remove?productId=1|Remove Product from Cart|
|DELETE http://localhost:8080/qurba/api/cart/{userid}/clear|Clear Cart|
|POST http://localhost:8080/qurba/api/checkout/{userid}|Check Out Process|
|GET http://localhost:8080/qurba/api/orders/{userid}|View Orders|
|GET http://localhost:8080/qurba/api/orders/{orderid}/summary|View Summary|
|GET http://localhost:8080/qurba/api/wishlist/{userId}|Get user's wishlist|
|POST http://localhost:8080/qurba/api/wishlist/{userId}/add/{productId}|Add product to wishlist|
|DELETE http://localhost:8080/qurba/api/wishlist/{userId}/remove/{productId} |Remove product from wishlist|
|GET http://localhost:8080/qurba/api/wishlist/{userId}/check/{productId}|Check if product is in wishlist|
|POST http://localhost:8080/qurba/api/products/{productId}/reviews|Add a review to a product|
|GET http://localhost:8080/qurba/api/products/{productId}/reviews|Get reviews for a product|
|GET http://localhost:8080/qurba/api/products/{productId}/rating|Get product rating|
|GET http://localhost:8080/qurba/api/users/profile|Get user profile|
|PUT http://localhost:8080/qurba/api/users/profile|Update user profile|

### Role: ADMIN
| Endpoint          | Description          |
|-------------------|----------------------|
|GET  http://localhost:8080/qurba/api/admin/products|Get All Products|
|POST http://localhost:8080/qurba/api/admin/products|Add Product|
|PUT http://localhost:8080/qurba/api/admin/products/{productid}|Update Product|
|DELETE http://localhost:8080/qurba/api/admin/products/{productid}|Delete Product|
|GET http://localhost:8080/qurba/api/admin/orders|Get All Orders|

## Link for the YouTube Presentation
https://youtu.be/U0I96IqagXw
## Result/Output (Screenshot of the output)

| 1. Home Page | 2. Contact Info |
|-------------|-----------------|
| <img src="https://github.com/user-attachments/assets/f4883fb1-e1b5-4c5a-8f21-b292995c7163" width="400"/> | <img src="https://github.com/user-attachments/assets/6c52b5f6-822c-4bfa-a9d6-d25fc37f863d" width="400"/> |

| 3. About Company | 4. Blog Page |
|------------------|--------------|
| <img src="https://github.com/user-attachments/assets/10800e3d-fe38-408a-becb-875d233ebe82" width="400"/> | <img src="https://github.com/user-attachments/assets/7d92e005-9099-4b65-88cf-45801b23d27c" width="400"/> |

| 5. Register Admin | 6. Home Page Admin |
|-------------------|--------------------|
| <img src="https://github.com/user-attachments/assets/fb1f34a7-196f-4acd-8872-0ab82bd4dc8b" width="400"/> | <img src="https://github.com/user-attachments/assets/f9e96dda-0d96-4c66-b1e2-b8c8de758943" width="400"/> |

| 7. Admin's Product Management | 8. Edit Product |
|------------------------------|-----------------|
| <img src="https://github.com/user-attachments/assets/2773cbd8-9164-4a9b-a97f-cf6f3aa22c54" width="400"/> | <img src="https://github.com/user-attachments/assets/498d960b-79e3-4cb6-af4e-ac6db7f26ca2" width="400"/> |

| 9. Add Product | 10. Category Management |
|----------------|-------------------------|
| <img src="https://github.com/user-attachments/assets/b59cfdf6-85fa-457e-b803-8d1fb08627f7" width="400"/> | <img src="https://github.com/user-attachments/assets/ccacda6d-9bdf-4b26-a0a2-0d7d479a48f4" width="400"/> |

| 11. Customer's Order Status | 12. Update Order Status |
|-----------------------------|--------------------------|
| <img src="https://github.com/user-attachments/assets/4b9bc30a-5f43-4434-a28d-a695ae78b9d4" width="400"/> | <img src="https://github.com/user-attachments/assets/75a5eebe-1b74-4e55-9fb5-69618a4e9603" width="400"/> |

| 13. Login Pages Customer | 14. Register Pages Customer |
|--------------------------|-----------------------------|
| <img src="https://github.com/user-attachments/assets/28293710-f8ec-49af-8285-bbf3327780d5" width="400"/> | <img src="https://github.com/user-attachments/assets/7fe8bea0-e819-43b9-922f-4d762ef826fb" width="400"/> |

| 15. Your Cart | 16. Your Order |
|--------------------------|-----------------------------|
| <img src="https://github.com/user-attachments/assets/bb4f9df6-a4a7-48b3-96d0-8ca0c765065d" width="400"/> | <img src="https://github.com/user-attachments/assets/89ed1d96-e4a4-44c9-8e04-885431662690" width="400"/> |

| 17. Product Category | 18. Customer Order   |
|--------------------------|-----------------------------|
| <img src="https://github.com/user-attachments/assets/92575b95-63ac-4d08-b683-364c81cf3f09" width="400"/> | <img src="https://github.com/user-attachments/assets/a3ecdba2-9c83-4213-ad62-9b6e67a8c87f" width="400"/> |

| 19. Review Product Customer | 20. Add Review Product   |
|--------------------------|-----------------------------|
| <img src="https://github.com/user-attachments/assets/481333a6-18dc-4370-abdc-09ad07a66c74" width="400"/> | <img src="https://github.com/user-attachments/assets/6bf8bb01-1825-4ac3-9dd9-4433b257db56" width="400"/> |

| 21. Add To Cart | 22. Wishlist    |
|--------------------------|-----------------------------|
| <img src="https://github.com/user-attachments/assets/e3b1c62e-5e7e-414d-9500-7eff9eb98051" width="400"/> | <img src="https://github.com/user-attachments/assets/4e5eba9d-8de6-4b4e-8b70-83f30070aaa7" width="400"/> |

| 23. Wishlist Page |
|--------------------------|
|<img src="https://github.com/user-attachments/assets/23021715-dc22-4d49-8dfa-ea3d7890fc3a" width="400"/>"|

| 24. Profile 1 |25. Profile 2|
|--------------------------|-----------------------------|
|<img src="https://github.com/user-attachments/assets/c658fc3e-a079-472d-8359-165d61fbf0ee" width="400"/>|<img src="https://github.com/user-attachments/assets/94ab1c22-04f6-415a-bf51-ee6964a22954" width="400"/>|









## References (Not less than 20)
- [1] MDN Web Docs. (2024, December 19). SPA (Single-page application). https://developer.mozilla.org/en-US/docs/Glossary/SPA

- [2] Gordadze, I. (2020, October 15). Spring Security with JWT for REST API. Toptal Engineering Blog. https://www.toptal.com/spring/spring-security-tutorial

- [3] Angular University. (2025, March 8). Angular Authentication with JWT: The complete guide. https://blog.angular-university.io/angular-jwt-authentication/

- [4] Karanam, R. (2023, August 15). Implementing JWT Authentication using Angular. Medium. https://raghuvardhankaranam.medium.com/implementing-jwt-authentication-using-angular-52bc82096b56

- [5] Kumar, P. (2024, November 20). Best practices for JWT authentication in Angular Apps. Syncfusion Blogs. https://www.syncfusion.com/blogs/post/best-practices-for-jwt-authentication-in-angular-apps/amp

- [6] GeeksforGeeks. (2025, April 14). JSON Web Token (JWT). https://www.geeksforgeeks.org/json-web-token-jwt/

- [7] GeeksforGeeks. (2024, August 7). What is SPA (Single page application) in AngularJS ? https://www.geeksforgeeks.org/what-is-spa-single-page-application-in-angularjs/

- [8] MDN Web Docs. (2024, December 19). SPA (Single-page application) - MDN Web Docs Glossary: Definitions of Web-related terms. https://developer.mozilla.org/en-US/docs/Glossary/SPA
  
- [9] IBM. (2025, April 23). CICS Transaction Server for z/OS: JSON Web Token (JWT). https://www.ibm.com/docs/en/cics-ts/6.x?topic=cics-json-web-token-jwt
  
- [10] Shopify. (2025, March 28). Ecommerce website design: Examples and tips. https://www.shopify.com/my/blog/best-ecommerce-sites
  
- [11] Hui, X. (2024, January 22). 10+ inspirational ecommerce website examples (Updated 2024). Exabytes Blog. https://www.exabytes.my/blog/inspirational-ecommerce-website-examples/
  
- [12] Angular. (n.d.). Angular CLI Overview and Command Reference. https://angular.dev/tools/cli
  
- [13] Angular Material. (n.d.). Material Design Components for Angular. https://material.angular.dev/
  
- [14] TypeScript. (n.d.). TypeScript: JavaScript with syntax for types. https://www.typescriptlang.org/
  
- [15] Spring Boot. (n.d.). Spring Boot Project Overview. https://spring.io/projects/spring-boot
  
- [16] Spring Web Services. (n.d.). Spring Web Services Project Overview. https://spring.io/projects/spring-ws
  
- [17] Spring Security. (n.d.). Spring Security Project Overview. https://spring.io/projects/spring-security
  
- [18] phpMyAdmin. (n.d.). phpMyAdmin. https://www.phpmyadmin.net/
  
- [19] Spring Initializr. (n.d.). Start a New Spring Boot Project. https://start.spring.io/
  
- [20] freeCodeCamp.org. (2022, February 16). Angular Tutorial for Beginners: Learn Angular & TypeScript [Video]. YouTube. https://www.youtube.com/watch?v=pg19Z8LL06w&t=1267s
  
- [21] Codevolution. (2021, August 4). Angular Authentication Tutorial - Using JWT [Video]. YouTube. https://www.youtube.com/watch?v=DQdB7wFEygo&t=62s
  
- [22] Amigoscode. (2022, January 3). Spring Boot Security + JWT | Full Course [Video]. YouTube. https://www.youtube.com/watch?v=gJrjgg1KVL4
  
- [23] Telusko. (2023, May 25). Spring Boot Crash Course | Spring Boot Tutorial [Video]. YouTube. https://www.youtube.com/watch?v=dFzvVoS-sRE&t=573s

- [24] Bucko, A., Vishi, K., Krasniqi, B., & Rexha, B. (2023, April 13). Enhancing JWT Authentication and Authorization in Web Applications Based on User Behavior History. Computers, 12(4), 78. https://doi.org/10.3390/computers12040078
  
