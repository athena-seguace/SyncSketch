const BoardNotFound = () => {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="text-center">
                <h1 className="text-3xl font-semibold">Board not found</h1>

                <p className="mt-2 text-muted-foreground">
                    The board you are looking for does not exist or was deleted.
                </p>
            </div>
        </div>
    );
};

export default BoardNotFound;
