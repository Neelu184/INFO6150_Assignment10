import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  CircularProgress,
} from "@mui/material";
import { fetchUsers } from "../store/usersSlice";

function Employees() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <main className="content-page admin-page">
      <header className="admin-header">
        <div>
          <p className="section-eyebrow">Admin</p>
          <h1>Employees</h1>
          <p>Everyone with an account on CareerConnect, and the role they have.</p>
        </div>

        {!loading && !error && (
          <div className="admin-count">
            <strong>{list.length}</strong>
            {list.length === 1 ? "user" : "users"}
          </div>
        )}
      </header>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {!error && (
        <div className="table-card">
          {loading ? (
            <div className="table-loading">
              <CircularProgress />
            </div>
          ) : list.length === 0 ? (
            <div className="table-empty">No users yet.</div>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Type</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {list.map((u) => (
                    <TableRow key={u._id} hover>
                      <TableCell>
                        <div className="user-cell">
                          <span className="user-avatar">
                            {u.fullName?.trim().charAt(0).toUpperCase() || "?"}
                          </span>
                          <span className="user-name">{u.fullName}</span>
                        </div>
                      </TableCell>
                      <TableCell className="user-email">{u.email}</TableCell>
                      <TableCell>
                        <span className={`type-badge ${u.type}`}>{u.type}</span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </div>
      )}
    </main>
  );
}

export default Employees;