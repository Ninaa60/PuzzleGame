const { useState, useEffect } = React;

function PuzzleGame() {

  // 任務彈窗
  const [selectedPiece, setSelectedPiece] = useState(null); // 目前選中的拼圖塊ID
  const [isLoadingTask, setIsLoadingTask] = useState(false); // 任務載入狀態
  const [taskDetail, setTaskDetail] = useState(null); // 任務詳情

  const openTask = (pieceId) => {
    setSelectedPiece(pieceId);
    setIsLoadingTask(true);

    const applyId = (window.AORFT && window.AORFT.applyId) ? window.AORFT.applyId : 0;
    const ajaxUrl = 'ajax_puzzle.php';
    const fetchUrl = ajaxUrl + '?action=get_task_detail&apply_id=' + applyId + '&task_id=' + pieceId;

    fetch(fetchUrl)
      .then(function(res) {
        return res.json();
      })
      .then(function(data) {
        if (data.success && data.task) {
          setTaskDetail(data.task);
        } else {
          console.error('Failed to load task:', data.message);
          setTaskDetail(null);
        }
        setIsLoadingTask(false);
      })
      .catch(function(err) {
        console.error('Fetch task error:', err);
        setIsLoadingTask(false);
    });
  };

  const closeTask = () => {
    setSelectedPiece(null);
    setTaskDetail(null);
  };

  return (
    <React.Fragment>

      {/* 拼圖主畫面 */}
      <div className="d-flex justify-content-center mt-2 mb-4">
        <div className="position-relative" style={{ maxWidth: '75%' }}>
          <img src="images/拼圖.png" alt="拼圖圖像" className="img-fluid rounded shadow" />
          {[...Array(160)].map((_, index) => (
            <div
              key={index}
              className="puzzle-mask"
              style={{
                top: `${Math.floor(index / 16) * 10}%`,
                left: `${(index % 16) * 6.25}%`,
                width: '6.25%',   // 100% / 16
                height: '10%',     // 100% / 10
              }}
              onClick={() => openTask(index + 1)}
            ></div>
          ))}
        </div>
      </div>
        
      {/* 任務彈窗 */}
      {/* {} 代表：在 React（JSX 語法）{ ... } 用來「在 HTML-like 標籤裡插入 JavaScript 表達式」。 */}
      {/* {selectedPiece && (...)} 代表：React（JSX 語法）的條件渲染，只有當 selectedPiece 有值時，才顯示右邊HTML畫面。 */}
      {selectedPiece && (
        <React.Fragment>
          <div className="modal-backdrop fade show" onClick={closeTask}></div>
          <div className="modal fade show d-block overflow-hidden" tabIndex="-1" >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">任務 #{selectedPiece}</h5>
                </div>
                <div className="modal-body" style={{maxHeight: 'calc(90vh - 120px)', overflowY: 'auto'}}>
                  <div>
                    {isLoadingTask ? (
                      <p>載入中...</p>
                    ) : taskDetail ? (
                      <React.Fragment>
                        <div className="mb-3">
                          <b>任務類型：</b>
                          <span>{getTaskTypeName(taskDetail.task_type)}</span>
                        </div>
                        <div className="mb-3">
                          <b>任務說明：</b>
                          <p>{taskDetail.task_description}</p>
                        </div>
                        <div className="mb-3">
                          <b>作答區：</b>
                        </div>                        
                        {taskDetail.is_completed && (
                          <div className="alert alert-success">
                            ✓ 此任務已完成
                          </div>
                        )}
                      </React.Fragment>
                    ) : (
                      <p>無法載入任務資料</p>
                    )}
                  </div>
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={closeTask}>關閉</button>
                  {taskDetail && !taskDetail.is_completed && (
                    <button className="btn btn-primary">開始任務</button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </React.Fragment>
      )}

      {/* 功能按鈕 */}
      <div className="d-flex justify-content-center my-3 ">
          <button className="btn btn-success btn-lg shadow">🏆 排行榜 </button>
      </div>

    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('puzzleApp')).render(<PuzzleGame />);
