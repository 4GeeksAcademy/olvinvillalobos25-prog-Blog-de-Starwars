import { useEffect, useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { Link } from "react-router-dom";
import characterImage from "../assets/img/luke.jpg";

export const CharacterCard = ({ character }) => {

	const { dispatch } = useGlobalReducer();

	const [details, setDetails] = useState(null);

	useEffect(() => {

		fetch(character.url)
			.then((response) => response.json())
			.then((data) => {
				setDetails(data.result.properties);
			})
			.catch((error) => console.log(error));

	}, [character.url]);

	const imageUrl = characterImage;
	console.log(imageUrl);

	return (

		<div
			className="card me-4"
			style={{
				minWidth: "400px"
			}}
		>

			<img
				src={imageUrl}
				alt={character.name}
				className="card-img-top"
				style={{
					height: "200px",
					objectFit: "cover"
				}}

				onError={(e) => {
					e.target.src =
					"https://starwars-visualguide.com/assets/img/big-placeholder.jpg";
				}}
			/>

			<div className="card-body">

				<h4 className="card-title">
					{character.name}
				</h4>

				<p className="card-text">

					<strong>Gender:</strong>{" "}
					{details?.gender || "Loading..."}

					<br />

					<strong>Hair Color:</strong>{" "}
					{details?.hair_color || "Loading..."}

					<br />

					<strong>Eye Color:</strong>{" "}
					{details?.eye_color || "Loading..."}

				</p>

				<div className="d-flex justify-content-between">

					<Link
						to={`/single/people/${character.uid}`}
						className="btn btn-outline-primary"
					>
						Learn More
					</Link>

					<button
						type="button"
						className="btn btn-outline-warning"
						onClick={() =>
							dispatch({
								type: "add_favorite",
								payload: character.name
							})
						}
					>
						<i className="fa-solid fa-heart"></i>
					</button>

				</div>

			</div>

		</div>
	);
};