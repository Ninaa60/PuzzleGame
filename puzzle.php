<? /* -------------- 各條件繳交區塊 ------------------- */?>

<? // //*** 為須調整成各條件內容的部分 ?>

<link href="puzzle.css" media="screen" rel="stylesheet" type="text/css" />   <!--拼圖CSS--> 
<!-- Bootstrap CSS -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossorigin="anonymous">
<!-- Bootstrap JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-MrcW6ZMFYlzcLA8Nl+NtUVF0sA7MsXsP1UyJoMp4YLEuNSfAP+JcXn/tWtIaxVXM" crossorigin="anonymous"></script>
<!-- React -->
<script src="https://unpkg.com/react@18/umd/react.development.js" crossorigin></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js" crossorigin></script>
<script src="https://unpkg.com/babel-standalone@6/babel.min.js"></script>


<script>
    <? //*** --------------------------- 各條件內容(js) --------------------------- ?>

    // window.AORFT = {
    //     applyId: <?php echo intval($applyId); ?>,
    //     ajaxUrl: 'ajax_puzzle.php'
    // };
    
    <? //*** --------------------------- 各條件內容(js) end --------------------------- ?>
</script>

<!-- React Component -->
<script type="text/babel" src="puzzle.js"></script>


<? //---------- 各條件繳交介面與功能 ---------- ?>

<div id="puzzle"><? //*** id=本條件頁面名稱 ?>

    <? ///--------------------------- 各條件內容 ---------------------------

        //*** --------------------------- 各條件內容(php) ---------------------------

        // require_once(__DIR__ . '/../../../require/aorft_db_con.php');

    ?>

    <!-- //***  --------------------------- 各條件內容(html) --------------------------- -->

    <? //*** 條件詳細說明?>

        <div id="puzzleApp"></div>
    
    <? //*** --------------------------- 各條件內容end --------------------------- ?>
</div>
<? //---------- 各條件繳交介面與功能end ---------- ?>
