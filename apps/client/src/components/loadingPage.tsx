const LoadingPage = () => {
    return (
        <div className="min-h-screen flex items-center justify-center py-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-muted border-t-foreground" />
                <span>Loading...</span>
            </div>
        </div>
    );
};

export default LoadingPage;
