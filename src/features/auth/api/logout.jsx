const logout = () => {
  localStorage.removeItem("authUser");
}

export default logout