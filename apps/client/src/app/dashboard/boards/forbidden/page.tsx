const BoardForbidden = () => {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="text-center">
                <h1 className="text-3xl font-semibold">Access denied</h1>

                <p className="mt-2 text-muted-foreground">
                    You do not have permission to access this board.
                </p>
            </div>
        </div>
    );
};

export default BoardForbidden;
