
import React from "react";
import { AuthProvider } from "../services/auth.jsx";
import App from "../App.jsx";
export default function AppWrapper(){ return (<AuthProvider><App/></AuthProvider>); }
