const SUPABASE_URL = "https://zzcelerailtvrqjfjbff.supabase.co";

const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp6Y2VsZXJhaWx0dnJxamZqYmZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5ODk1MTAsImV4cCI6MjA5NjU2NTUxMH0.Z4IVQRTYLu8Hc3ivsZTT8ioq-Fns4Tv6pBKx9Vh8EXY";

const client = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

async function loadStudents() {

    const { data, error } = await client
        .from("students")
        .select("*")
        .order("id", { ascending: true });

    if (error) {
        console.log(error);
        return;
    }

    const table =
        document.getElementById("student-list");

    table.innerHTML = "";

    data.forEach(student => {

        table.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.full_name}</td>
            <td>${student.student_code}</td>
            <td>${student.class_name}</td>
            <td>${new Date(student.created_at).toLocaleString()}</td>
            <td>
                <button
                    class="delete-btn"
                    onclick="deleteStudent(${student.id})">
                    Xóa
                </button>
            </td>
        </tr>
        `;
    });
}

async function addStudent() {

    const full_name =
        document.getElementById("full_name").value;

    const student_code =
        document.getElementById("student_code").value;

    const class_name =
        document.getElementById("class_name").value;

    if (
        full_name === "" ||
        student_code === "" ||
        class_name === ""
    ) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    const { error } = await client
        .from("students")
        .insert([
            {
                full_name,
                student_code,
                class_name
            }
        ]);

    if (error) {
    console.log(error);
    alert(error.message);
    return;
    }

    document.getElementById("full_name").value = "";
    document.getElementById("student_code").value = "";
    document.getElementById("class_name").value = "";

    loadStudents();
}

async function deleteStudent(id) {

    if (!confirm("Bạn có chắc muốn xóa?")) {
        return;
    }

    const { error } = await client
        .from("students")
        .delete()
        .eq("id", id);

    if (error) {
        console.log(error);
        alert("Xóa thất bại!");
        return;
    }

    loadStudents();
}

loadStudents();