import { useState } from "react";
import "./App.css";
import { Link, Links, Route, Routes } from "react-router";

function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<>test</>} />
                <Route path="/1" element={<>test1</>} />
                <Route path="/2" element={<>test2</>} />
            </Routes>
        </>
    );
}

export default App;
