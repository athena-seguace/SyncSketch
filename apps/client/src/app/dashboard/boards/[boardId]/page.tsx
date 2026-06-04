import BoardClient from "./client";

const BoardPage = async ({
    params,
}: {
    params: Promise<{ boardId: string }>;
}) => {
    const { boardId } = await params;

    return <BoardClient boardId={boardId} />;
};

export default BoardPage;
