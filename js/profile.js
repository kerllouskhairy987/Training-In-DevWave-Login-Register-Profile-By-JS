const profileName = document.getElementById('profileName')
const profileEmail = document.getElementById('profileEmail')
const userIdFromLocalStorage = localStorage.getItem('userId')
const logout = document.getElementById('logout')

const usersInLocalStorage = JSON.parse(localStorage.getItem('users'))

const user = usersInLocalStorage?.find((user) => user.id === Number(userIdFromLocalStorage))

if (!user) {
    profileName.innerHTML = "No User Found"
    profileEmail.innerHTML = "No Email Found"
    logout.style.display = "none";
} else if (user) {
    profileName.innerHTML = user.name
    profileEmail.innerHTML = user.email
}

logout.addEventListener('click', () => {
    localStorage.removeItem('userId')
    window.location.href = 'login.html'
})