// <?php
//     session_start(); // 加入 session 支援
//     header('Content-Type: application/json');
//     require_once(__DIR__ . '/../../../require/aorft_db_con.php');

//     $action = $_GET['action'] ;

//     //彈窗任務內容
//     if ($action === 'get_task_detail') {

//         $apply_id = isset($_GET['apply_id']) ? intval($_GET['apply_id']) : 0;
//         $task_id = isset($_GET['task_id']) ? intval($_GET['task_id']) : 0;
        
//         if ($task_id <= 0) {
//             echo json_encode(['success' => false, 'message' => 'task_id missing']);
//             exit;
//         }elseif ($apply_id <= 0) {
//             echo json_encode(['success' => false, 'message' => 'apply_id missing']);
//             exit;
//         }

//         // 任務說明
//         $stmt = $dba->prepare("
//             SELECT 
//                 task_id,
//                 task_type,
//                 task_description,
//                 task_score
//             FROM vora_puzzle_tasks
//             WHERE task_id = :task_id
//         ");
//         $stmt->execute([':task_id' => $task_id]);
//         $task = $stmt->fetch(PDO::FETCH_ASSOC);

//         if (!$task) {
//             echo json_encode(['success' => false, 'message' => '任務不存在']);
//             exit;
//         }

//         // 任務完成狀況
//         $stmt2 = $dba->prepare("
//             SELECT COUNT(*) as is_completed
//             FROM vora_puzzle_progress
//             WHERE apply_id = :apply_id AND task_id = :task_id
//         ");
//         $stmt2->execute([':apply_id' => $apply_id, ':task_id' => $task_id]);
//         $task['is_completed'] = intval($stmt2->fetchColumn()) > 0;

//         echo json_encode(['success' => true, 'task' => $task]);
//     }
// ?>