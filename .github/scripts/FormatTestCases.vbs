' ============================================================================
' FormatTestCases.vbs - Convert Test Cases CSV to Formatted Excel Workbook
' ============================================================================
' Purpose: Transform test case CSV files into professionally formatted Excel 
'          workbooks with headers, colors, borders, and auto-fit columns
' Usage: cscript FormatTestCases.vbs [CSV_FILE_PATH] [OUTPUT_PATH]
' ============================================================================

Option Explicit
Dim objFSO, objShell, strCSVPath, strOutputPath, strInputCSV, strOutputXLS
Dim objExcel, objWorkbook, objWorksheet, objSheet
Dim arrLines, arrFields, i, j, k
Dim intRow, intCol
Dim objRange, objCell

' Get FSO and Shell objects
Set objFSO = CreateObject("Scripting.FileSystemObject")
Set objShell = CreateObject("WScript.Shell")

' ============================================================================
' CONFIGURATION
' ============================================================================
' Default paths - modify as needed
strInputCSV = "Functional Testing\AUTO-456\Test_Cases_AUTO-456.csv"
strOutputPath = "Functional Testing\AUTO-456\"

' Get command-line arguments if provided
If WScript.Arguments.Count >= 1 Then
    strInputCSV = WScript.Arguments(0)
End If

If WScript.Arguments.Count >= 2 Then
    strOutputPath = WScript.Arguments(1)
End If

' Construct full paths
Dim strCurrentDir
strCurrentDir = objShell.CurrentDirectory

If Not Right(strOutputPath, 1) = "\" Then
    strOutputPath = strOutputPath & "\"
End If

strCSVPath = strCurrentDir & "\" & strInputCSV
strOutputXLS = strCurrentDir & "\" & strOutputPath & objFSO.GetBaseName(strInputCSV) & ".xlsx"

' ============================================================================
' VALIDATION
' ============================================================================
WScript.Echo "========================================="
WScript.Echo "FormatTestCases.vbs - Excel Formatter"
WScript.Echo "========================================="
WScript.Echo "Input CSV: " & strCSVPath
WScript.Echo "Output XLS: " & strOutputXLS
WScript.Echo ""

' Check if CSV file exists
If Not objFSO.FileExists(strCSVPath) Then
    WScript.Echo "ERROR: CSV file not found: " & strCSVPath
    WScript.Quit(1)
End If

WScript.Echo "✓ CSV file found"

' ============================================================================
' CREATE EXCEL WORKBOOK
' ============================================================================
On Error Resume Next

' Create Excel Application
Set objExcel = CreateObject("Excel.Application")

If Err.Number <> 0 Then
    WScript.Echo "ERROR: Failed to create Excel application"
    WScript.Echo "Make sure Microsoft Excel is installed on this machine"
    WScript.Quit(1)
End If

objExcel.Visible = False
objExcel.DisplayAlerts = False

WScript.Echo "✓ Excel application created"

' Create new workbook
Set objWorkbook = objExcel.Workbooks.Add()
Set objWorksheet = objWorkbook.Sheets(1)
objWorksheet.Name = "Test Cases"

WScript.Echo "✓ Workbook created"

' ============================================================================
' READ CSV AND POPULATE EXCEL
' ============================================================================
Dim objCSVFile, strLine, strHeader, strFullLine
Set objCSVFile = objFSO.OpenTextFile(strCSVPath, 1) ' 1 = ForReading

intRow = 1
Do While Not objCSVFile.AtEndOfStream
    strFullLine = ""
    
    ' Read the first line
    strLine = objCSVFile.ReadLine()
    strFullLine = strLine
    
    ' Check if this line has an unclosed quoted field (multi-line cell)
    ' Count quotes to determine if we need to continue reading
    Do While CountUnmatchedQuotes(strFullLine) > 0 And Not objCSVFile.AtEndOfStream
        strLine = objCSVFile.ReadLine()
        strFullLine = strFullLine & vbCrLf & strLine
    Loop
    
    ' Parse CSV (handles quoted fields including multi-line)
    arrFields = ParseCSV(strFullLine)
    
    ' Write to worksheet
    For intCol = 0 To UBound(arrFields)
        Set objCell = objWorksheet.Cells(intRow, intCol + 1)
        Dim strCellValue
        strCellValue = arrFields(intCol)
        
        ' Remove surrounding quotes if present
        If Len(strCellValue) > 1 Then
            If Left(strCellValue, 1) = """" And Right(strCellValue, 1) = """" Then
                strCellValue = Mid(strCellValue, 2, Len(strCellValue) - 2)
            End If
        End If
        
        ' Replace escaped quotes with single quotes
        strCellValue = Replace(strCellValue, """""", """")
        
        ' Trim leading/trailing spaces but preserve internal line breaks
        strCellValue = Trim(strCellValue)
        
        objCell.Value = strCellValue
    Next
    
    intRow = intRow + 1
Loop

objCSVFile.Close()

WScript.Echo "✓ Data imported: " & (intRow - 1) & " rows"

' ============================================================================
' APPLY FORMATTING
' ============================================================================
Dim intLastRow, intLastCol, objHeaderRange

intLastRow = objWorksheet.UsedRange.Rows.Count
intLastCol = objWorksheet.UsedRange.Columns.Count

WScript.Echo "✓ Data range: " & intLastRow & " rows x " & intLastCol & " columns"

' Format Header Row (Row 1)
Set objHeaderRange = objWorksheet.Rows(1)

With objHeaderRange
    .Font.Bold = True
    .Font.Color = RGB(255, 255, 255) ' White text
    .Interior.Color = RGB(31, 78, 121) ' Dark blue background
    .HorizontalAlignment = -4108 ' xlCenter
    .VerticalAlignment = -4108 ' xlCenter
    .WrapText = True
    .RowHeight = 30
End With

WScript.Echo "✓ Header formatting applied"

' Format Data Rows (alternating colors)
Dim objDataRange, blnIsEvenRow
For i = 2 To intLastRow
    Set objDataRange = objWorksheet.Rows(i)
    
    blnIsEvenRow = (i Mod 2 = 0)
    
    If blnIsEvenRow Then
        objDataRange.Interior.Color = RGB(242, 242, 242) ' Light gray
    Else
        objDataRange.Interior.Color = RGB(255, 255, 255) ' White
    End If
    
    With objDataRange
        .Font.Name = "Calibri"
        .Font.Size = 10
        .HorizontalAlignment = -4131 ' xlLeft
        .VerticalAlignment = -4108 ' xlTop
        .WrapText = True
    End With
Next

WScript.Echo "✓ Data row formatting applied (alternating colors)"

' Apply borders to all cells
Dim objBorderRange
Set objBorderRange = objWorksheet.Range("A1").CurrentRegion

With objBorderRange.Borders
    .LineStyle = 1 ' xlContinuous
    .Weight = 2 ' xlThin
    .Color = RGB(192, 192, 192) ' Gray
End With

WScript.Echo "✓ Borders applied"

' ============================================================================
' ENABLE TEXT WRAPPING AND AUTO-FIT COLUMNS
' ============================================================================
Dim objColumn, objUsedRange

' Enable text wrapping for all cells in used range
Set objUsedRange = objWorksheet.UsedRange
objUsedRange.WrapText = True
objUsedRange.VerticalAlignment = -4108 ' xlTop alignment

' Set optimal column widths
Dim colWidths
colWidths = Array(15, 30, 35, 30, 35, 40, 12, 15, 15, 25, 18, 15)

For intCol = 1 To intLastCol
    Set objColumn = objWorksheet.Columns(intCol)
    
    ' Set column width from predefined array if available
    If intCol <= UBound(colWidths) + 1 Then
        objColumn.ColumnWidth = colWidths(intCol - 1)
    Else
        objColumn.ColumnWidth = 25 ' Default width for extra columns
    End If
Next

' Set row height for header to accommodate wrapped text
objWorksheet.Rows(1).RowHeight = 40

' Set minimum row height for data rows
For i = 2 To intLastRow
    objWorksheet.Rows(i).RowHeight = -1 ' Auto-fit row height
Next

WScript.Echo "✓ Text wrapping enabled"
WScript.Echo "✓ Columns formatted with optimal widths"

' ============================================================================
' ADD SUMMARY SHEET
' ============================================================================
Dim objSummarySheet, intCriticalCount, intHighCount, intMediumCount, intLowCount
Dim intFunctionalCount, intRegressionCount, intIntegrationCount
Dim intAutomatedCount, intManualCount

intCriticalCount = 0
intHighCount = 0
intMediumCount = 0
intLowCount = 0
intFunctionalCount = 0
intRegressionCount = 0
intIntegrationCount = 0
intAutomatedCount = 0
intManualCount = 0

' Count test cases by priority and type
For i = 2 To intLastRow
    Select Case UCase(objWorksheet.Cells(i, 7).Value) ' Priority column (7)
        Case "CRITICAL"
            intCriticalCount = intCriticalCount + 1
        Case "HIGH"
            intHighCount = intHighCount + 1
        Case "MEDIUM"
            intMediumCount = intMediumCount + 1
        Case "LOW"
            intLowCount = intLowCount + 1
    End Select
    
    Select Case UCase(objWorksheet.Cells(i, 8).Value) ' Test Type column (8)
        Case "FUNCTIONAL"
            intFunctionalCount = intFunctionalCount + 1
        Case "REGRESSION"
            intRegressionCount = intRegressionCount + 1
        Case "INTEGRATION"
            intIntegrationCount = intIntegrationCount + 1
    End Select
    
    Select Case objWorksheet.Cells(i, 12).Value ' Automation Status column (12)
        Case "Automated"
            intAutomatedCount = intAutomatedCount + 1
        Case "Manual"
            intManualCount = intManualCount + 1
    End Select
Next

' Create Summary Sheet
Set objSummarySheet = objWorkbook.Sheets.Add()
objSummarySheet.Name = "Summary"
objSummarySheet.Move , objWorkbook.Sheets.Count

With objSummarySheet
    ' Title
    .Cells(1, 1).Value = "Test Case Summary"
    .Cells(1, 1).Font.Bold = True
    .Cells(1, 1).Font.Size = 14
    .Rows(1).RowHeight = 25
    
    ' Summary Data
    .Cells(3, 1).Value = "Metric"
    .Cells(3, 2).Value = "Count"
    
    Dim rowNum
    rowNum = 4
    
    .Cells(rowNum, 1).Value = "Total Test Cases"
    .Cells(rowNum, 2).Value = intLastRow - 1
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = ""
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = "By Priority:"
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = "  Critical"
    .Cells(rowNum, 2).Value = intCriticalCount
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = "  High"
    .Cells(rowNum, 2).Value = intHighCount
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = "  Medium"
    .Cells(rowNum, 2).Value = intMediumCount
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = "  Low"
    .Cells(rowNum, 2).Value = intLowCount
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = ""
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = "By Test Type:"
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = "  Functional"
    .Cells(rowNum, 2).Value = intFunctionalCount
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = "  Regression"
    .Cells(rowNum, 2).Value = intRegressionCount
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = "  Integration"
    .Cells(rowNum, 2).Value = intIntegrationCount
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = ""
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = "By Automation Status:"
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = "  Automated"
    .Cells(rowNum, 2).Value = intAutomatedCount
    rowNum = rowNum + 1
    
    .Cells(rowNum, 1).Value = "  Manual"
    .Cells(rowNum, 2).Value = intManualCount
    
    ' Format Summary Sheet
    .Columns(1).AutoFit()
    .Columns(2).AutoFit()
    .Columns(2).Width = 20
End With

WScript.Echo "✓ Summary sheet created"

' ============================================================================
' SAVE WORKBOOK
' ============================================================================
' Delete default Sheet2 if it exists
On Error Resume Next
objWorkbook.Sheets("Sheet2").Delete
On Error Goto 0

' Save as Excel format (.xlsx)
objWorkbook.SaveAs strOutputXLS, 51 ' 51 = xlOpenXMLWorkbook (.xlsx)

WScript.Echo "✓ Workbook saved: " & strOutputXLS

' ============================================================================
' CLEANUP AND REPORT
' ============================================================================
objWorkbook.Close
objExcel.Quit

Set objWorksheet = Nothing
Set objWorkbook = Nothing
Set objExcel = Nothing
Set objFSO = Nothing
Set objShell = Nothing

WScript.Echo ""
WScript.Echo "========================================="
WScript.Echo "✓ SUCCESS: Test cases formatted"
WScript.Echo "========================================="
WScript.Echo "Output: " & strOutputXLS
WScript.Echo ""
WScript.Echo "Summary:"
WScript.Echo "  Total Test Cases: " & (intLastRow - 1)
WScript.Echo "  Priority - Critical: " & intCriticalCount & ", High: " & intHighCount & ", Medium: " & intMediumCount & ", Low: " & intLowCount
WScript.Echo "  Type - Functional: " & intFunctionalCount & ", Regression: " & intRegressionCount & ", Integration: " & intIntegrationCount
WScript.Echo "  Automation - Automated: " & intAutomatedCount & ", Manual: " & intManualCount
WScript.Echo "========================================="

' ============================================================================
' HELPER FUNCTION: Count Unmatched Quotes (determine if multi-line cell)
' ============================================================================
Function CountUnmatchedQuotes(csvLine)
    Dim intQuoteCount, intPos, strChar
    intQuoteCount = 0
    
    For intPos = 1 To Len(csvLine)
        strChar = Mid(csvLine, intPos, 1)
        If strChar = """" Then
            ' Check if it's an escaped quote (double quote)
            If intPos < Len(csvLine) And Mid(csvLine, intPos + 1, 1) = """" Then
                intPos = intPos + 1 ' Skip next quote
            Else
                intQuoteCount = intQuoteCount + 1
            End If
        End If
    Next
    
    ' Odd number of quotes means unclosed field
    CountUnmatchedQuotes = intQuoteCount Mod 2
End Function

' ============================================================================
' HELPER FUNCTION: Parse CSV Line
' ============================================================================
Function ParseCSV(csvLine)
    Dim arrResult(), intPos, intStart, blnInQuotes, intFieldCount
    Dim strChar, strField
    
    intStart = 1
    blnInQuotes = False
    intFieldCount = 0
    intPos = 1
    strField = ""
    
    Do While intPos <= Len(csvLine)
        strChar = Mid(csvLine, intPos, 1)
        
        If strChar = """" Then
            ' Check if it's an escaped quote (double quote)
            If intPos < Len(csvLine) And Mid(csvLine, intPos + 1, 1) = """" Then
                ' Escaped quote - add single quote to field
                strField = strField & """"
                intPos = intPos + 1
            Else
                ' Toggle quote state
                blnInQuotes = Not blnInQuotes
            End If
        ElseIf strChar = "," And Not blnInQuotes Then
            ' Field delimiter found
            ReDim Preserve arrResult(intFieldCount)
            arrResult(intFieldCount) = strField
            strField = ""
            intFieldCount = intFieldCount + 1
        Else
            ' Regular character (including line breaks)
            strField = strField & strChar
        End If
        
        intPos = intPos + 1
    Loop
    
    ' Add last field
    ReDim Preserve arrResult(intFieldCount)
    arrResult(intFieldCount) = strField
    
    ParseCSV = arrResult
End Function
