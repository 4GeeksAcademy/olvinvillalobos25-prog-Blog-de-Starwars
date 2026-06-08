import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {

	const { store, dispatch } = useGlobalReducer();

	return (
		<nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

			<div className="container-fluid">

				<Link
					to="/"
					className="navbar-brand text-warning fw-bold"
				>
					STAR WARS BLOG
				</Link>

				<button
					className="navbar-toggler"
					type="button"
					data-bs-toggle="collapse"
					data-bs-target="#navbarNav"
					aria-controls="navbarNav"
					aria-expanded="false"
					aria-label="Toggle navigation"
				>
					<span className="navbar-toggler-icon"></span>
				</button>

				<div
					className="collapse navbar-collapse justify-content-end"
					id="navbarNav"
				>

					<div className="dropdown">

						<button
							className="btn btn-warning dropdown-toggle"
							type="button"
							data-bs-toggle="dropdown"
							aria-expanded="false"
						>
							Favorites ({store.favorites.length})
						</button>

						<ul className="dropdown-menu dropdown-menu-end">

							{
								store.favorites.length === 0 &&
								<li className="dropdown-item">
									No favorites yet
								</li>
							}

							{
								store.favorites.map((item, index) => (

									<li
										key={index}
										className="dropdown-item d-flex justify-content-between align-items-center"
									>

										<span>{item}</span>

										<i
											className="fa-solid fa-trash text-danger"
											style={{ cursor: "pointer" }}
											onClick={() =>
												dispatch({
													type: "remove_favorite",
													payload: item
												})
											}
										></i>

									</li>

								))
							}

						</ul>

					</div>

				</div>

			</div>

		</nav>
	);
};