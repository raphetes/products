import React from "react";

const useFetch = () => {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

	function request(url) {
		try {
			setLoading(true);
			setError(false);
			fetch(url)
				.then((response) => response.json())
				.then((json) => setData(json));
		} catch (erro) {
			setError("não encontramos os items...");
		} finally {
			setLoading(false);
		}
	}
  return { data, loading, error, request };
};

export default useFetch;
