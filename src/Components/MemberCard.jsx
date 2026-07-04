export default function MemberCard ({name, role, email, avatar}) {
    return (
        <div>
            <h3>Name: {name}</h3>
            <p>Role: {role}</p>
            <p>Email: {email}</p>
            <img src={avatar} alt={name} />
        </div>
    );
}