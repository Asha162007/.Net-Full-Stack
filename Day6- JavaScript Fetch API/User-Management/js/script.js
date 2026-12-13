const API_URL = "https://dummyjson.com/users";

const USERS_PER_PAGE = 10;

const usersContainer = document.getElementById("usersContainer");

const searchInput = document.getElementById("searchInput");

const genderFilter = document.getElementById("genderFilter");

const ageFilter = document.getElementById("ageFilter");

const departmentFilter = document.getElementById("departmentFilter");

const sortOption = document.getElementById("sortOption");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

const pageNumber = document.getElementById("pageNumber");

const loading = document.getElementById("loading");

const errorMessage = document.getElementById("errorMessage");

const refreshBtn = document.getElementById("refreshBtn");

const resultCount = document.getElementById("resultCount");

const totalUsers = document.getElementById("totalUsers");

const maleUsers = document.getElementById("maleUsers");

const femaleUsers = document.getElementById("femaleUsers");

const totalDepartments = document.getElementById("totalDepartments");

const departmentStats = document.getElementById("departmentStats");

const userModal = document.getElementById("userModal");

const modalDetails = document.getElementById("modalDetails");

const closeModal = document.getElementById("closeModal");

let allUsers = [];

let currentPage = 1;
async function fetchUsers() {

    try {

        loading.style.display = "block";

        loading.textContent = "Loading users...";

        errorMessage.textContent = "";

        usersContainer.innerHTML = "";

        refreshBtn.disabled = true;

        refreshBtn.textContent = "Loading...";

        // Store all API users here
        let fetchedUsers = [];

        let skip = 0;

        let total = 0;

        // Fetch users in batches of 10
        do {

            const response = await fetch(
                `${API_URL}?limit=${USERS_PER_PAGE}&skip=${skip}`
            );

            // Check HTTP response
            if (!response.ok) {

                throw new Error(
                    `HTTP Error: ${response.status}`
                );

            }

            // Convert API response into JSON
            const data = await response.json();

            // Retrieve users array
            fetchedUsers = fetchedUsers.concat(data.users);

            total = data.total;

            skip += USERS_PER_PAGE;

        } while (fetchedUsers.length < total);

        // Store all users
        allUsers = fetchedUsers;

        // Reset page
        currentPage = 1;

        // Hide loading
        loading.style.display = "none";

        // Update dashboard
        updateDashboard();

        // Populate department filter
        populateDepartmentFilter();

        // Display statistics
        displayStatistics();

        console.log("API Data Successfully Fetched");

        console.log("Total Users:", allUsers.length);

        console.log("Users Array:", allUsers);

    }

    catch (error) {

        console.error("Fetch Error:", error);

        loading.style.display = "none";

        errorMessage.textContent =
            "Unable to load users. Please check your internet connection and try again.";

    }

    finally {

        refreshBtn.disabled = false;

        refreshBtn.textContent = "↻ Refresh Data";

    }

}
function populateDepartmentFilter() {

    const departments = [
        ...new Set(
            allUsers.map(user => user.company.department)
        )
    ];
    departmentFilter.innerHTML =
        '<option value="all">All Departments</option>';

    departments.sort().forEach(function(department) {

        const option = document.createElement("option");

        option.value = department;

        option.textContent = department;

        departmentFilter.appendChild(option);

    });

}
function displayStatistics() {
    totalUsers.textContent = allUsers.length;
    const maleCount = allUsers.filter(function(user) {

        return user.gender.toLowerCase() === "male";

    }).length;

    maleUsers.textContent = maleCount;
    const femaleCount = allUsers.filter(function(user) {

        return user.gender.toLowerCase() === "female";

    }).length;

    femaleUsers.textContent = femaleCount;
    const departments = [
        ...new Set(
            allUsers.map(user => user.company.department)
        )
    ];

    totalDepartments.textContent = departments.length;
    departmentStats.innerHTML = "";

    departments.sort().forEach(function(department) {

        const count = allUsers.filter(function(user) {

            return user.company.department === department;

        }).length;

        const departmentElement = document.createElement("div");

        departmentElement.className = "department-item";

        departmentElement.textContent =
            `${department}: ${count} users`;

        departmentStats.appendChild(departmentElement);

    });

}

function filterUsers() {

    let filteredUsers = [...allUsers];

    // Search by first name or last name
    const searchValue = searchInput.value
        .trim()
        .toLowerCase();

    if (searchValue !== "") {

        filteredUsers = filteredUsers.filter(function(user) {

            const firstName = user.firstName.toLowerCase();

            const lastName = user.lastName.toLowerCase();

            return firstName.includes(searchValue) ||
                   lastName.includes(searchValue);

        });

    }


    // Gender filter
    const selectedGender = genderFilter.value;

    if (selectedGender !== "all") {

        filteredUsers = filteredUsers.filter(function(user) {

            return user.gender.toLowerCase() === selectedGender;

        });

    }


    // Age filter
    const selectedAge = ageFilter.value;

    if (selectedAge === "above") {

        filteredUsers = filteredUsers.filter(function(user) {

            return user.age > 30;

        });

    }

    else if (selectedAge === "below") {

        filteredUsers = filteredUsers.filter(function(user) {

            return user.age < 30;

        });

    }


    // Department filter
    const selectedDepartment = departmentFilter.value;

    if (selectedDepartment !== "all") {

        filteredUsers = filteredUsers.filter(function(user) {

            return user.company.department === selectedDepartment;

        });

    }
    return filteredUsers;
}
function sortUsers(users) {

    const sortValue = sortOption.value;

    const sortedUsers = [...users];

    if (sortValue === "az") {

        sortedUsers.sort(function(a, b) {

            return a.firstName.localeCompare(b.firstName);

        });

    }

    else if (sortValue === "za") {

        sortedUsers.sort(function(a, b) {

            return b.firstName.localeCompare(a.firstName);

        });

    }

    else if (sortValue === "ageAsc") {

        sortedUsers.sort(function(a, b) {

            return a.age - b.age;

        });

    }

    else if (sortValue === "ageDesc") {

        sortedUsers.sort(function(a, b) {

            return b.age - a.age;

        });

    }

    return sortedUsers;

}
function updateDashboard() {

    // Search and filter
    let filteredUsers = filterUsers();

    // Sort users
    filteredUsers = sortUsers(filteredUsers);

    // Calculate total pages
    const totalPages = Math.ceil(
        filteredUsers.length / USERS_PER_PAGE
    );

    // Keep page within valid range
    if (totalPages === 0) {

        currentPage = 1;

    }

    else if (currentPage > totalPages) {

        currentPage = totalPages;

    }
    const startIndex = (currentPage - 1) * USERS_PER_PAGE;

    const endIndex = startIndex + USERS_PER_PAGE;
    const currentUsers = filteredUsers.slice(
        startIndex,
        endIndex
    );
    displayUsers(currentUsers);
    resultCount.textContent =
        `${filteredUsers.length} users found`;
    pageNumber.textContent =
        `Page ${currentPage} of ${totalPages}`;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled =
        totalPages === 0 || currentPage >= totalPages;

}

function displayUsers(users) {
    usersContainer.innerHTML = "";
    if (users.length === 0) {
        const emptyMessage = document.createElement("div");
        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "No users found!";
        usersContainer.appendChild(emptyMessage);
        return;
    }
    users.forEach(function(user) {
        const card = document.createElement("div");
        card.className = "user-card";
        const userTop = document.createElement("div");

        userTop.checkVisibility
        const image = document.createElement("img");

        image.src = user.image;

        image.alt = `${user.firstName} ${user.lastName}`;

        image.loading = "lazy";

        userTop.appendChild(image);
        const userHeading = document.createElement("div");

        const name = document.createElement("h3");

        name.textContent =
            `${user.firstName} ${user.lastName}`;

        const id = document.createElement("p");

        id.textContent = `User ID: ${user.id}`;

        userHeading.appendChild(name);

        userHeading.appendChild(id);

        userTop.appendChild(userHeading);
        const info = document.createElement("div");

        info.className = "user-info";

        const gender = document.createElement("span");

        gender.className = "gender";

        gender.textContent = user.gender;

        info.appendChild(gender);
        const details = [
            ["Age", user.age],
            ["Email", user.email],
            ["Phone", user.phone],
            [
                "Address",
                `${user.address.address}, ${user.address.city}`
            ],
            ["Company", user.company.name]
        ];

        details.forEach(function(detail) {

            const paragraph = document.createElement("p");

            const label = document.createElement("strong");

            label.textContent = detail[0] + ": ";

            paragraph.appendChild(label);

            paragraph.appendChild(
                document.createTextNode(String(detail[1]))
            );

            info.appendChild(paragraph);

        });
        const viewButton = document.createElement("button");

        viewButton.className = "view-btn";

        viewButton.textContent = "View Details";
        viewButton.addEventListener("click", function() {

            showUserDetails(user);

        });
        card.appendChild(userTop);

        card.appendChild(info);

        card.appendChild(viewButton);

        usersContainer.appendChild(card);

    });

}
function showUserDetails(user) {
    modalDetails.innerHTML = "";
    const profile = document.createElement("div");

    profile.className = "modal-profile";

    const image = document.createElement("img");

    image.src = user.image;

    image.alt = `${user.firstName} ${user.lastName}`;

    const name = document.createElement("h2");

    name.textContent =
        `${user.firstName} ${user.lastName}`;

    const userId = document.createElement("p");

    userId.textContent = `User ID: ${user.id}`;

    profile.appendChild(image);

    profile.appendChild(name);

    profile.appendChild(userId);

    const info = document.createElement("div");

    info.className = "modal-info";

    const details = [

        ["First Name", user.firstName],
        ["Last Name", user.lastName],
        ["Age", user.age],
        ["Gender", user.gender],
        ["Email", user.email],
        ["Phone", user.phone],
        ["Address", user.address.address],
        ["City", user.address.city],
        ["State", user.address.state],
        ["Postal Code", user.address.postalCode],
        ["Company", user.company.name],
        ["Department", user.company.department],
        ["Job Title", user.company.title]

    ];

    details.forEach(function(detail) {

        const paragraph = document.createElement("p");

        const label = document.createElement("strong");

        label.textContent = detail[0] + ": ";

        paragraph.appendChild(label);

        paragraph.appendChild(
            document.createTextNode(String(detail[1] ?? "N/A"))
        );

        info.appendChild(paragraph);

    });


    modalDetails.appendChild(profile);

    modalDetails.appendChild(info);
    userModal.style.display = "flex";

}

closeModal.addEventListener("click", function() {

    userModal.style.display = "none";

});
userModal.addEventListener("click", function(event) {

    if (event.target === userModal) {

        userModal.style.display = "none";

    }

});
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        userModal.style.display = "none";

    }

});
searchInput.addEventListener("input", function() {

    currentPage = 1;

    updateDashboard();

});
genderFilter.addEventListener("change", function() {

    currentPage = 1;

    updateDashboard();

});

ageFilter.addEventListener("change", function() {

    currentPage = 1;

    updateDashboard();

});

departmentFilter.addEventListener("change", function() {

    currentPage = 1;

    updateDashboard();

});
sortOption.addEventListener("change", function() {

    currentPage = 1;

    updateDashboard();

});
nextBtn.addEventListener("click", function() {

    currentPage++;

    updateDashboard();

});
prevBtn.addEventListener("click", function() {

    if (currentPage > 1) {

        currentPage--;

        updateDashboard();

    }

});
refreshBtn.addEventListener("click", function() {
    searchInput.value = "";

    genderFilter.value = "all";

    ageFilter.value = "all";

    departmentFilter.value = "all";

    sortOption.value = "default";

    currentPage = 1;
    fetchUsers();

});
fetchUsers();
