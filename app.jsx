function App() {
	const [students, setStudents] = React.useState([]);

	function handleSubmit(event) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget);
		const student = Object.fromEntries(formData.entries());
		setStudents((currentStudents) => [...currentStudents, student]);
		event.currentTarget.reset();
	}

	return (
	<main>
	<h1>Student Registration</h1>
	<form onSubmit={handleSubmit}>
		<label>
			Roll number
			<input name="rollNumber" required />
			</label>
		<label>
			Name
			<input name="name" required />
			</label>
			<label>
				Email
			<input name="email" type="email" required />
			</label>
			<label>
					Branch
			<input name="branch" required />
				</label>
				<label>
					Mobile number
					<input name="mobile" type="tel" required />
				</label>
				<button type="submit">Add student</button>
			</form>

			<h2>Registered students</h2>
			<div className="table-wrap">
				<table>
					<thead>
						<tr>
					<th>Roll number</th>
							<th>Name</th>
							<th>Email</th>
							<th>Branch</th>
							<th>Mobile number</th>
						</tr>
					</thead>
	<tbody>
			{students.map((student, index) => (
				<tr key={`${student.rollNumber}-${index}`}>
				<td>{student.rollNumber}</td>
				<td>{student.name}</td>
					<td>{student.email}</td>
						<td>{student.branch}</td>
						<td>{student.mobile}</td>
				</tr>
			))}
		</tbody>
		</table>
		</div>
		</main>
	);
}
