import { Box, Button, Stack } from '@mui/material'
import { type PointerEvent as ReactPointerEvent, useState } from 'react'

import { t } from '../app/i18n'
import { chrome } from '../app/theme'
import { useDocState } from '../features/document/DocumentContext'
import { LEFT_PANE_MAX, LEFT_PANE_MIN, MAIN_TOOLBAR_HEIGHT } from '../lib/constants'
import { ResizableDivider } from './ResizableDivider'
import { ExportActions } from './toolbar/ExportActions'
import { FilenameField } from './toolbar/FilenameField'
import { MoreMenu } from './toolbar/MoreMenu'
import { PageNavigator } from './toolbar/PageNavigator'
import { SelectionActions } from './toolbar/SelectionActions'
import { ToolbarDivider } from './toolbar/ToolbarIconButton'
import { ZoomControl } from './toolbar/ZoomControl'

interface MainToolbarProps {
  narrow: boolean
  listOpen: boolean
  onToggleList: () => void
  leftPaneWidth: number
  busy: boolean
  outputFilename: string
  onOutputFilenameChange: (value: string) => void
  onCommitFilename: () => void
  zoom: number
  zoomInput: string
  onZoomInputChange: (value: string) => void
  onChangeZoom: (delta: number) => void
  onApplyZoomPercent: (value: string) => void
  twoPageView: boolean
  onToggleTwoPageView: () => void
  onOpenApiKey: () => void
  onExport: () => void
  onPrint: () => void
  onResizeStart: (event: ReactPointerEvent) => void
}

/** The top toolbar: selection actions (left pane), filename, page navigation,
 *  zoom, and export controls (right). Owns the overflow-menu anchor. */
export function MainToolbar(props: MainToolbarProps) {
  const { pages } = useDocState()
  const pagesEmpty = pages.length === 0
  const [menuAnchorEl, setMenuAnchorEl] = useState<HTMLElement | null>(null)

  const navigation = (
    <Stack
      direction="row"
      alignItems="center"
      spacing={{ xs: 0, sm: 0.25 }}
      sx={{ justifySelf: { xs: 'start', md: 'center' }, minWidth: 'max-content' }}
    >
      <PageNavigator />
      <ToolbarDivider />
      <ZoomControl
        zoom={props.zoom}
        zoomInput={props.zoomInput}
        pagesEmpty={pagesEmpty}
        onZoomInputChange={props.onZoomInputChange}
        onChangeZoom={props.onChangeZoom}
        onApplyZoomPercent={props.onApplyZoomPercent}
      />
    </Stack>
  )
  const exportsRow = (
    <ExportActions
      menuOnly={props.narrow && pagesEmpty}
      disabled={props.busy || pagesEmpty}
      onPrint={props.onPrint}
      onExport={props.onExport}
      onOpenMenu={(event) => setMenuAnchorEl(event.currentTarget)}
    />
  )
  const filename = (
    <FilenameField
      value={props.outputFilename}
      onChange={props.onOutputFilenameChange}
      onCommit={props.onCommitFilename}
    />
  )
  return (
    <Box
      component="header"
      sx={{
        height: MAIN_TOOLBAR_HEIGHT * (props.narrow && !pagesEmpty ? 2 : 1),
        flexDirection: props.narrow ? 'column' : 'row',
        display: 'flex',
        bgcolor: chrome.toolbarBg,
        color: chrome.toolbarText,
        borderBottom: `1px solid ${chrome.dividerOnDark}`,
      }}
    >
      {props.narrow ? (
        <>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ height: MAIN_TOOLBAR_HEIGHT, px: 1, gap: 0.75 }}
          >
            {pagesEmpty ? (
              <strong>securePDF</strong>
            ) : (
              <>
                <Button
                  color="inherit"
                  onClick={props.onToggleList}
                  sx={{ minHeight: 44, whiteSpace: 'nowrap', flexShrink: 0 }}
                >
                  {props.listOpen ? t('preview.label') : t('rail.label')}
                </Button>
                {filename}
              </>
            )}
            {exportsRow}
          </Stack>
          {!pagesEmpty && (
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-evenly"
              sx={{ height: MAIN_TOOLBAR_HEIGHT }}
            >
              {props.listOpen ? <SelectionActions busy={props.busy} /> : navigation}
            </Stack>
          )}
        </>
      ) : (
        <>
          <Box
            sx={{
              width: props.leftPaneWidth,
              minWidth: LEFT_PANE_MIN,
              maxWidth: LEFT_PANE_MAX,
              flex: '0 0 auto',
              height: '100%',
              display: 'grid',
              gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
              alignItems: 'center',
              px: 0.5,
              overflow: 'hidden',
            }}
          >
            <SelectionActions busy={props.busy} />
          </Box>
          <ResizableDivider variant="dark" presentational onResizeStart={props.onResizeStart} />
          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              height: '100%',
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr) auto',
                md: 'minmax(120px, 1fr) auto minmax(110px, 1fr)',
              },
              alignItems: 'center',
              gap: { xs: 0, md: 1 },
              px: { xs: 0.5, md: 1 },
              overflow: 'hidden',
            }}
          >
            {filename}

            {navigation}

            {exportsRow}
          </Box>
        </>
      )}
      <MoreMenu
        anchorEl={menuAnchorEl}
        open={Boolean(menuAnchorEl)}
        pagesEmpty={pagesEmpty}
        twoPageView={props.twoPageView}
        onClose={() => setMenuAnchorEl(null)}
        onOpenApiKey={props.onOpenApiKey}
        onToggleTwoPageView={props.onToggleTwoPageView}
      />
    </Box>
  )
}
