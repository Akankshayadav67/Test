import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'; //currected import path for Bootstap css
import { Toaster } from 'bootstrap/dist/js/bootstrap.min.js';////currected import path for Bootstap js
import UserTabel from './Table/UserTable';
export default function App() {
  return (
  <>
  <Toaster></Toaster>
  <UserTabel/>
  </>
  );
}

