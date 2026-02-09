function Dashboard({logoutUser}){
    const user = localStorage.getItem("user")

    return(
        <div className="bg-white p-10 rounded-x1 shadow text-center">
            <h1 className="text-2xl font-bold">WElcome {user}</h1>
            <p className="mt-2 text-gray-600">You are logged In</p>

            <button
            onClick={logoutUser}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-600">
                logout

            </button>

        </div>

    )
}
export default Dashboard;