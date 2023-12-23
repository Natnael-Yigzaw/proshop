import React, { useState } from "react";
import { InputBase, IconButton, Paper } from "@mui/material";
import { Search as SearchIcon } from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";

const SearchBox = () => {
  const navigate = useNavigate();
  const { keyword: urlKeyword } = useParams();
  const [keyword, setKeyword] = useState(urlKeyword || "");

  const submitHandler = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      setKeyword("");
      navigate(`/search/${keyword}`);
    } else {
      navigate("/");
    }
  };

  return (
    <Paper
      component="form"
      sx={{
        p: "5px",
        display: "flex",
        alignItems: "center",
        width: "80%",
        margin: "0 auto",
        borderRadius: "20px",
      }}
      onSubmit={submitHandler}
    >
      <InputBase
        sx={{ ml: 2, flex: 1 }}
        placeholder="Searching for..."
        inputProps={{ "aria-label": "search for" }}
        onChange={(e) => setKeyword(e.target.value)}
        value={keyword}
      />
      <IconButton type="submit" sx={{ p: "5px" }} aria-label="search">
        <SearchIcon />
      </IconButton>
    </Paper>
  );
};

export default SearchBox;
