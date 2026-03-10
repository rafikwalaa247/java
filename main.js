let role= prompt('what is your role?');
switch(role)
{
    case 'admin':
        document.writeln('update,create,delete');
        break;
    case 'moderator':
        document.writeln('create,delete');
        break;
    case 'editor':
        document.writeln('update');
        break;
    default:
        document.writeln('hello user');
}