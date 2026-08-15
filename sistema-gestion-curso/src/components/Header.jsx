function Header({ title, description, txtButton }) {
    return (
        <div className="flex justify-between items-center bg-gray-100 p-4 border-b">
            <div>
                <h1 className="text-xl font-bold">{title}</h1>
                <p className="text-gray-600">{description}</p>
            </div>
            <div>
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    {txtButton}
                </button>
            </div>
        </div>
    );
}

export default Header;